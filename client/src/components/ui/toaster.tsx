import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, testId, ...props }) {
        return (
          <Toast key={id} {...props} data-testid={testId || `toast-${id}`}>
            <div className="grid gap-1">
              {title && <ToastTitle data-testid={testId ? `${testId}-title` : `toast-title-${id}`}>{title}</ToastTitle>}
              {description && (
                <ToastDescription data-testid={testId ? `${testId}-description` : `toast-description-${id}`}>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
