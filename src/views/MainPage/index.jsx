import ProfileItem from "../../base-ui/ProfileItem"
import SectionExp from "../../component/SectionExp"
import SectionInfo from "../../component/SectionInfo"
import SectionIntro from "../../component/SectionIntro"
import { MainPageWrapper } from "./style"

function MainPage() {
  
  return (
    <MainPageWrapper>
      <div className="main">
        <ProfileItem title="👤基本信息" type={SectionInfo} />
        <ProfileItem title="🛠️ 技能概览" type={SectionIntro} />
        <ProfileItem title="🚀 项目经历" type={SectionExp} />
      </div>
    </MainPageWrapper>
  )
}

export default MainPage
