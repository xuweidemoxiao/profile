import { IntroItemWrapper } from "./style"

function IntroItem(props) {
  const { title, intro, color='#1ab5e0'} = props

  return (
    <IntroItemWrapper $color={color}>
      <div className="intro-item">
        <div className="title">{title}</div>
        <div className="intro">{intro}</div>
      </div>
    </IntroItemWrapper>
  )
}

export default IntroItem
