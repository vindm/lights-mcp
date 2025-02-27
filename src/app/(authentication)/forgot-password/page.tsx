import AuthenticationFlow from '#/packages/authentication/components/AuthenticationFlow';
import { AuthenticationFlowType } from '#/packages/authentication/components/AuthenticationFlowType';
import AuthenticationLayoutV2 from '#/packages/authentication/components/AuthenticationLayoutV2';

interface PageProps {
  searchParams: { next?: string; utm_from?: string };
}
export default function Page(props: PageProps) {
  const nextUrl = props.searchParams.next;

  return (
    <AuthenticationLayoutV2
      header='Reset password'
      leftBlockTitle={'Keep winning in paid social with Superads!'}
      withIllustrations
    >
      <AuthenticationFlow
        type={AuthenticationFlowType.RESET_PASSWORD}
        initialValues={{}}
        nextUrl={nextUrl}
      />
    </AuthenticationLayoutV2>
  );
}
