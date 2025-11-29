import { ButtonProps } from "../../types"

export default function Button({
  href,
  text,
  bgColor = '',
  textColor = '',
  hoverBgColor = '',
  hoverTextColor = '',
  padding = '',
  fontSize = '',
  fontWeight = '',
  borderRadius = '',
  border = '',
  borderColor = '',
  width = 'inline-block',
  target = '_blank',
  onClick,
  textAlign,
  type = 'button',
}: ButtonProps) {
  const className = `${bgColor} ${textColor}
                         ${padding} ${fontSize} ${fontWeight} ${textAlign} 
                         ${borderRadius} ${border} ${borderColor} 
                         ${hoverBgColor} ${hoverTextColor} ${width}
                         transition duration-300 ease-in-out  cursor-pointer`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={className}
        onClick={onClick}
      >
        {text}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {text}
    </button>
  )
}
