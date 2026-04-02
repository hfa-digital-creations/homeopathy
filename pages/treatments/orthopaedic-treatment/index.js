import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
// import HeroBanner from "@/components/user/treatment/orthopaedictreatment/orthoherobanner";
import Banner from "@/components/Banner";
import UserLayout from "@/components/user/UserLayout";
import { conditions,heroBannerData } from "@/data/orthodata";

const RespiratoryCare = () => {

    return (
        <UserLayout>
            {/* <HeroBanner /> */}
            <Banner data={heroBannerData}/>
            <ConditionsGrid conditions={conditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )

}


export default RespiratoryCare;