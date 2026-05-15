export default function Button({ children, variant='', block, ...rest }) {
  const cls = ['btn', variant, block ? 'block':''].filter(Boolean).join(' ')
  return <button className={cls} {...rest}>{children}</button>
}
