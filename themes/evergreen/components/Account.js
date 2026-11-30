import dynamic from 'next/dynamic'
import SmartLink from '@/components/SmartLink'
import NotionPage from '@/components/NotionPage'
import { Heading } from './Collections'

const SignIn = dynamic(
  () => import('@clerk/nextjs').then((module) => module.SignIn),
  { ssr: false }
)
const SignUp = dynamic(
  () => import('@clerk/nextjs').then((module) => module.SignUp),
  { ssr: false }
)
const DashboardHeader = dynamic(
  () => import('@/components/ui/dashboard/DashboardHeader'),
  { ssr: false }
)
const DashboardBody = dynamic(
  () => import('@/components/ui/dashboard/DashboardBody'),
  { ssr: false }
)

function AccountPage({ title, children }) {
  return (
    <>
      <Heading title={title} />
      {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
        <div className="flex justify-center">{children}</div>
      ) : (
        <p>
          本站未开启会员服务。 <SmartLink href="/">返回首页</SmartLink>
        </p>
      )}
    </>
  )
}

export function LayoutSignIn() {
  return (
    <AccountPage title="登录">
      <SignIn />
    </AccountPage>
  )
}

export function LayoutSignUp() {
  return (
    <AccountPage title="注册">
      <SignUp />
    </AccountPage>
  )
}

export function LayoutDashboard({ post }) {
  return (
    <>
      {post?.blockMap && !post.password && (
        <div className="eg-reader" id="article-wrapper">
          <NotionPage post={post} />
        </div>
      )}
      <AccountPage title="会员中心">
        <div className="w-full">
          <DashboardHeader />
          <DashboardBody />
        </div>
      </AccountPage>
    </>
  )
}
