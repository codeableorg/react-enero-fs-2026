import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { API_URL } from '../../config';
import type { Product } from '../../types';

import styles from './styles.module.css';
import Button from '../../ui/button';
import Container from '../../ui/container';

export default function ProductPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );

  useEffect(() => {
    async function runEffect() {
      try {
        const response = await fetch(`${API_URL}/products/${slug}`);
        const body = await response.json();

        if (!response.ok) throw new Error(body.error);

        setProduct(body.data);
        setStatus('success');
      } catch (error) {
        console.error(error);
        setStatus('error');
      }
    }

    runEffect();
  }, [slug]);

  if (status === 'error') {
    return (
      <section className={styles['product-error']}>
        <Container>
          <p className={styles['product-error__message']}>
            Algo salió mal. Por favor, intenta recargar la página.
          </p>
        </Container>
      </section>
    );
  }

  if (status === 'loading' || product === null) {
    return null;
  }

  return (
    <section className={styles['product']}>
      <Container className={styles['product__container']}>
        <div className={styles['product__image']}>
          <img
            src={product.imgSrc}
            alt={product.name}
            className={styles['product__image-content']}
          />
        </div>
        <div className={styles['product__info']}>
          <h1 className={styles['product__title']}>{product.name}</h1>
          <p className={styles['product__price']}>S/ {product.price / 100}</p>
          <p className={styles['product__description']}>
            {product.description}
          </p>
          {/* 🚧 Por ahora el botón no hace nada. */}
          <Button type='button' size='xl' className={styles['product__button']}>
            Agregar al Carrito
          </Button>
          {/* <Separator className={styles['product__separator']} /> */}
          <br />
          <div className={styles['product__features']}>
            <h2 className={styles['product__features-title']}>
              Características
            </h2>
            <ul className={styles['product__features-list']}>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
