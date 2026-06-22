import { IconLinkWrapper } from "./style"

function IconLink(props) {
  const { icon, info } = props
  const IconComponent = icon

  return (
    <IconLinkWrapper>    
        {info=='广东'
          ?<span><IconComponent />{info}</span>
          :<a href={`https://github.com/${info}`} target="_blank" rel="noopener noreferrer"><IconComponent />{info}</a>
        }
    </IconLinkWrapper>
  )
}

export default IconLink
