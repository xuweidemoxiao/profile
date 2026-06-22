import SectionInfo from "../../component/SectionInfo"
import { ProfileItemWrapper } from "./style"

function ProfileItem(props) {
  const { title, type } = props
  const Component = type

  return (
    <ProfileItemWrapper>
      <div className="profile-item">
        <div className="header">
          <h2>{title}</h2>
        </div>
        {type && <Component />}
      </div>
    </ProfileItemWrapper>
  )
}

export default ProfileItem
