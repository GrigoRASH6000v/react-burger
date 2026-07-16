import type { Ingredient } from '@/types/Ingredient';

import styles from './ingredient-details.module.css';

export const IngredientDetails = ({
  image,
  calories,
  name,
  proteins,
  fat,
  carbohydrates,
}: Ingredient): React.JSX.Element => {
  return (
    <div className={styles.container}>
      <img
        data-testid="ingredient-detail-image"
        src={image}
        className={styles.image}
        alt={`Изображение ингридиента: ${name}`}
      />
      <span
        data-testid="ingredient-detail-name"
        className="mb-8 text text_type_main-medium"
      >
        {name}
      </span>
      <div className={styles.table}>
        <div className={styles.col}>
          <span className="mb-2 text text_type_main-default text_color_inactive">
            Калории,ккал
          </span>
          <span className="text text_type_digits-default text_color_inactive">
            {calories}
          </span>
        </div>
        <div className={styles.col}>
          <span className="mb-2 text text_type_main-default text_color_inactive">
            Белки, г
          </span>
          <span className="text text_type_digits-default text_color_inactive">
            {proteins}
          </span>
        </div>
        <div className={styles.col}>
          <span className="mb-2 text text_type_main-default text_color_inactive">
            Жиры, г
          </span>
          <span className="text text_type_digits-default text_color_inactive">
            {fat}
          </span>
        </div>
        <div className={styles.col}>
          <span className="mb-2 text text_type_main-default text_color_inactive">
            Углеводы, г
          </span>
          <span className="text text_type_digits-default text_color_inactive">
            {carbohydrates}
          </span>
        </div>
      </div>
    </div>
  );
};
