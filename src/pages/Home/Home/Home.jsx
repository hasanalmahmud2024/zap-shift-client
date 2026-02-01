import React from 'react';
import Banner from '../Banner/Banner';
import HowItWorks from '../HowItWorks/HowItWorks';
import OurServices from '../OurServices/OurServices';
import Brands from '../Brands/Brands';
import Features from './Features/Features';
import MerchantCustomerSection from '../MerchantCustomerSection/MerchantCustomerSection';
import FAQ from '../FAQ/FAQ';
import CustomerReview from '../CustomerReview/CustomerReview';



const Home = () => {
    return (
        <div className='w-[98%] mx-auto mt-20'>
            <Banner></Banner>
            <HowItWorks></HowItWorks>
            <OurServices></OurServices>
            <Brands></Brands>
            <Features></Features>
            <MerchantCustomerSection></MerchantCustomerSection>
            <CustomerReview></CustomerReview>
            <FAQ></FAQ>
        </div>
    );
};

export default Home;