import { SectionExpWrapper } from "./style"
import IntroItem from "../../base-ui/IntroItem"
import profile from "../../data/profile.json"


function SectionExp(props) {
  const { projects } = profile

  return (
    <SectionExpWrapper>
      {/* <IntroItem title={<a href="https://www.baidu.com">姓名</a>}  intro="张三" color="#5bd377" />
      <IntroItem title="性别" intro="男" color="#accb4f" />
      <IntroItem title="手机号" intro="13800000000" color="#5bd377" />
      <IntroItem title="邮箱" intro="zhangsan@example.com" color="#cb4f9e" />
      <IntroItem title="工作经历" intro="在公司A工作3年" color="#d7a12d" /> */}
      {projects.map((item, index) => (
        <IntroItem 
          key={index}
          title={<a href={item.link}>{item.title}</a>} 
          intro={<ul>
              {item.intro.split('。 ').map((seg, i) => (
                <li key={i}>{seg}</li>
              ))}
            </ul>} 
          color={item.color} 
        />
      ))}
    </SectionExpWrapper>
  )
}

export default SectionExp
