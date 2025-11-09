import { Field, Input } from '@chakra-ui/react'
import type { InputProps } from '@chakra-ui/react'

const RHFInput = ({
  inputProps,
  label,
}: {
  inputProps?: InputProps
  label?: string
}) => {
  return (
    <Field.Root color="black" mb={4}>
      {label && <Field.Label>{label}</Field.Label>}
      <Input {...inputProps} />
    </Field.Root>
  )
}

export default RHFInput
