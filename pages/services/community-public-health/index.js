

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,communityServices } from "@/data/community-public-health";


const CommunityHealth = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={communityServices}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default CommunityHealth;
