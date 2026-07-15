import { Button } from '@krgaa/react-developer-burger-ui-components';

import styles from './error-message.module.css';

export const ErrorMessage = ({
  text = 'Ошибка при загрузке((',
}: {
  text?: string;
}): React.JSX.Element => {
  return (
    <div className={styles.error_message}>
      <span className="text text_type_main-medium mb-5">{text}</span>
      <Button onClick={() => window.location.reload()} size="small" type="primary">
        <span className="text text_type_main-small">Перезагрузите страницу</span>
      </Button>
    </div>
  );
};
