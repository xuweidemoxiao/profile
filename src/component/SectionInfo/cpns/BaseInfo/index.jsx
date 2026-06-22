import { BaseInfoWrapper } from "./style"



function BaseInfo(props) {
  const { title, value } = props

  return (
    <BaseInfoWrapper>
      <div className="base-info">
          <strong>{title}：</strong>
          <span>{value}</span>
      </div>   
    </BaseInfoWrapper>
  )
}

export default BaseInfo
