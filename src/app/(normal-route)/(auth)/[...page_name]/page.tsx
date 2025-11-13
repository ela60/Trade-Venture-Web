import RoleForm from "@/components/userForm/RoleForm";
import VerifyForm from "@/components/userForm/VerifyForm";
import { cookies } from "next/headers";



enum PAGE {
    EMAIL_VERIFY_PAGE = "email-verification",
    ROLE_SELECTION_PAGE = "role-selection",
  
    
}

const VerifyPage = ({
  params
}) => {
  const  {page_name} = params;

  const cookieStore = cookies();
  const pageId = cookieStore.get("next-page")?.value;

  const email = cookieStore.get("signup-email")?.value;


  let requestBody:any = {
     email: email,
  }
  console.log(requestBody);

  
  switch (page_name[0].toLowerCase()){
      case PAGE.EMAIL_VERIFY_PAGE :
            requestBody = {
              email: email,
              type: page_name[0]
            }






  }



  return (
    <>
      {
        pageId === PAGE.EMAIL_VERIFY_PAGE && (<div className="container py-10">
          <VerifyForm requestBody={requestBody} />
      </div>)
      }
      {
        pageId ===  PAGE.ROLE_SELECTION_PAGE && (<div className="">
          <RoleForm requestBody={requestBody} />
      </div>)
      }
    </>
  );
};

export default VerifyPage;
