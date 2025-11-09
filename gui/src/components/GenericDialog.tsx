import React from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPositioner,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
  DialogCloseTrigger,
  Button,
  type ButtonProps,
} from '@chakra-ui/react'

interface GenericDialogProps {
  open: boolean
  onOpenChange: ({ open }: { open: boolean }) => void
  title?: string
  children: React.ReactNode
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  showFooter?: boolean
  showCloseButton?: boolean
}

export const DialogButton: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <Button
      color="black"
      bg="#f2f2f2"
      _hover={{
        bg: 'black',
        color: 'white',
      }}
      {...props}
    >
      {children}
    </Button>
  )
}

const GenericDialog: React.FC<GenericDialogProps> = ({
  open,
  onOpenChange,
  title = 'Dialog',
  children,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  showFooter = true,
  showCloseButton = true,
}) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="lg" bg="#fff" rounded="xl" shadow="lg" p={0}>
          <DialogHeader px={6} py={4}>
            <DialogTitle color="black">{title}</DialogTitle>
            {showCloseButton && (
              <DialogCloseTrigger asChild>
                <DialogButton>x</DialogButton>
              </DialogCloseTrigger>
            )}
          </DialogHeader>
          <DialogBody px={6} py={4} color="black">
            {children}
          </DialogBody>
          {showFooter && (
            <DialogFooter
              px={6}
              py={4}
              display="flex"
              justifyContent="flex-end"
              gap={3}
            >
              <DialogButton onClick={() => onOpenChange({ open: false })}>
                {cancelText}
              </DialogButton>
              <DialogButton
                onClick={() => {
                  onConfirm?.()
                  onOpenChange({ open: false })
                }}
              >
                {confirmText}
              </DialogButton>
            </DialogFooter>
          )}
        </DialogContent>
      </DialogPositioner>
    </Dialog.Root>
  )
}

export default GenericDialog
