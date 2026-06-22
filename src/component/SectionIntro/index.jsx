import { SectionIntroWrapper } from "./style"
import IntroItem from "../../base-ui/IntroItem"
import profile from "../../data/profile.json"

function SectionIntro(props) {
  const { skills } = profile

  return (
    <SectionIntroWrapper>
      {/* <IntroItem title="姓名" intro="张三" color="#5bd377" />
      <IntroItem title="性别" intro="男" color="#accb4f" />
      <IntroItem title="手机号" intro="13800000000" color="#5bd377" />
      <IntroItem title="邮箱" intro="zhangsan@example.com" color="#cb4f9e" />
      <IntroItem title="工作经历" intro="在公司A工作3年" color="#d7a12d" /> */}
      {skills.map((item, index) => (
        <IntroItem key={index} title={item.title} intro={item.intro} color={item.color} />
      ))}
    </SectionIntroWrapper>
  )
}

export default SectionIntro
