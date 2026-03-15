import { Button, type ButtonProps } from 'antd'
import type { ReactNode } from 'react'

export type HeaderButtonProps = {
  icon: ReactNode
} & Omit<ButtonProps, 'icon' | 'type' | 'style'>

export default function HeaderButton({ icon, ...rest }: HeaderButtonProps) {
  return (
    <Button
      type="text"
      icon={icon}
      style={{
        width: 64,
        height: 64,
        fontSize: 16,
      }}
      {...rest}
    ></Button>
  )
}
