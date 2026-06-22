import IntroItem from "../../base-ui/IntroItem"
import BaseInfo from "./cpns/BaseInfo"
import { SectionInfoWrapper } from "./style"
import profileImg from "../../assets/img/profileImg.jpg"
import profile from "../../data/profile.json"
import IconLink from "./cpns/IconLink"
import LocationIcon from "../../assets/svg/LocationIcon"
import GithubIcon from "../../assets/svg/GithubIcon"

function SectionInfo() {
  const { baseInfo } = profile
  
  return (
    <SectionInfoWrapper>
      <div className="section-info">
        <div className="left">
          <div className="base-info">
            <BaseInfo title="姓名" value={baseInfo.name} />
            <BaseInfo title="年龄" value={baseInfo.age} />
            <BaseInfo title="电话" value={baseInfo.phone} />
            <BaseInfo title="邮箱" value={<a href={`mailto:${baseInfo.email}`}>{baseInfo.email}</a>} />
            <BaseInfo title="主修课程" value={baseInfo.major} />
            <BaseInfo title="获奖经历" value={baseInfo.award} />
            <div className="icon-links">  
              <IconLink icon={GithubIcon} info='xuweidemoxiao' />
              <IconLink icon={LocationIcon} info='广东' />
            </div>
          </div>
          <div className="intro-item">
            <IntroItem title="个人介绍" intro={baseInfo.personalIntro} />
          </div>
        </div>
        <div className="right">
          <img src={profileImg} alt="" />
        </div> 
      </div>
    </SectionInfoWrapper>
  )
}

export default SectionInfo
