import React, { forwardRef, useImperativeHandle, Ref, useEffect } from 'react';

import { Text } from 'react-figma-ui/ui';
import { isPanelLayout, usePluginEnvironment } from '@app/pluginEnvironment';
import styles from './styles.module.scss';

const copy = require('clipboard-copy');

export interface ToastRefI {
  show: (params: ToastIPropsI) => void;
}

export const Toast = forwardRef<ToastRefI, {}>((_, ref: Ref<ToastRefI>) => {
  const [toasts, setToasts] = React.useState<ToastIPropsI[]>([]);
  const [copiedToast, setCopiedToast] = React.useState<ToastIPropsI | null>(
    null
  );
  const isPanel = isPanelLayout(usePluginEnvironment());

  useImperativeHandle(ref as Ref<ToastRefI>, () => ({
    show: (params) => {
      setToasts([
        ...toasts,
        {
          title: params.title ?? 'Title',
          message: params.message,
          link: params.link,
          copyText: params.copyText,
          onCopy: params.onCopy,
          options: {
            type: params.options?.type ?? 'info',
            timeout: params.options?.timeout ?? 5000,
            onClose: params.options?.onClose,
          },
        },
      ]);
    },
  }));

  const handleCopy = async (event: React.MouseEvent, toast: ToastIPropsI) => {
    // a click on the toast closes it
    event.stopPropagation();

    try {
      await copy(toast.copyText);
      setCopiedToast(toast);
      toast.onCopy?.();
      setTimeout(() => setCopiedToast(null), 2000);
    } catch (error) {
      console.error('Could not copy the toast details', error);
    }
  };

  const handleClose = (index: number) => {
    const toast = toasts[index];
    toast.options?.onClose?.();
    setToasts(toasts.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (toasts[0]?.options?.type === 'error') {
      return;
    }

    const timeout = setTimeout(() => {
      if (toasts.length) {
        handleClose(0);
      }
    }, toasts[0]?.options?.timeout || 3000);

    return () => clearTimeout(timeout);
  }, [toasts]);

  return (
    <div
      className={`${styles.toastContainer} ${
        isPanel ? styles.panelToastContainer : ''
      }`}
    >
      <div className={styles.toastWrapper}>
        {toasts.map((toast, index) => (
          <div
            key={index}
            className={`${styles.toast} ${
              styles[toast.options.type ?? 'info']
            }`}
            onClick={() => handleClose(index)}
          >
            <Text fontWeight="bold" className={styles.title}>
              {toast.options.type === 'error'
                ? '⛔️ '
                : toast.options.type === 'warn'
                ? '⚠️ '
                : toast.options.type === 'info'
                ? 'ℹ️ '
                : '🎉 '}
              {toast.title}
            </Text>

            <Text className={styles.message}>{toast.message}</Text>

            {toast.link && (
              <a
                className={styles.link}
                href={toast.link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {toast.link.label}
              </a>
            )}

            {toast.copyText && (
              <button
                type="button"
                className={styles.copyButton}
                onClick={(event) => handleCopy(event, toast)}
              >
                <Text>
                  {copiedToast === toast ? 'Copied!' : 'Copy details'}
                </Text>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});
