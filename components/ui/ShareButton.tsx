import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React, { ComponentPropsWithoutRef } from 'react'

type ShareButtonProps = {
  children: React.ReactNode
} & Pick<ComponentPropsWithoutRef<typeof Button>, 'variant' | 'size'>

export default function ShareButton ({
  children,
  variant,
  size,
}: ShareButtonProps) {
  return <Button variant={ variant } size={ size }>
    <Shield className="text-blue-600"/> { children }
  </Button>
}