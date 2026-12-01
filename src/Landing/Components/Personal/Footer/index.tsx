'use client'
import { appLinks } from '@/data/app';
import { WhiteLogo } from '../../../../components/Logo';
// import './footer.scss';
import { FormEvent, useState } from 'react';
import { trackAction } from '../../../../utils/tracker';
import { documents, icons } from '../../../../assets';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';

const socials = [
  {
    icon: icons.facebook,
    link: '',
    name: 'facebook',
  },
  {
    icon: icons.linked,
    link: '',
    name: 'linkedIn',
  },
  {
    icon: icons.instagram,
    link: '',
    name: 'instagram',
  },
  {
    icon: icons.twitter,
    link: '',
    name: 'twitter',
  }
]

const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const pathname = usePathname()
  const path = pathname === '/business_app' ? `${pathname}/` : pathname !== '/' ? '/' : '';

  const saveSub = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    // submitInquiry({
    //   first_name: 'Subscription',
    //   last_name: 'Subscription',
    //   issue: 'Subscription',
    //   phone_number: 'Subscription',
    //   email,
    // }, () => {
    //   setLoading(false);
    //   setEmail('');
    // }, setLoading, 'Subscription')
  };

  return (
    <div className="new-footer h-fit bg-[#042527] px-[6%] py-[6%]">
      {
        pathname.includes('business_app') && (
          <div className='flex flex-col justify-center items-center w-full border-b border-[#FFFFFF1A] mb-[100px] pb-[100px]'>
            <h1 className='text-white font-medium text-[40px] w-10/12 max-w-[620px] text-center'>Open your Azatme account now. It’s fast and easy.</h1>
            <a href={appLinks.register} className="bg-az-teal h-[50px] text-white mt-10 w-fit font-medium text-sm px-10 font-Onest rounded-md flex items-center">Create an account - It’s free</a>
          </div>
        )
      }
      <div className="subscribe section mb-20">
        <p className='text-[26px] lg:text-4xl font-medium max-w-[650px] w-full text-white mb-[40px]'>
          Subscribe to our weekly newsletter
          for fun, finance, update and more.
        </p>
        <form className='footer-form w-full lg:w-fit flex flex-col lg:flex-row ' onSubmit={saveSub}>
          <div className='flex flex-row h-[50px] w-full lg:w-fit rounded-md'>
            <div className='h-[50px] w-[50px] flex flex-row justify-center items-center border border-[#FFFFFF4D] px-4 rounded-s-md'>
              <img src={icons.Message} alt="" />
            </div>
            <input
              type="email"
              value={email}
              onChange={({ target }) => {
                setEmail(target.value);
              }}
              placeholder='Email Address'
              required
              className='w-full lg:w-[30rem] bg-transparent text-white border border-[#FFFFFF4D] px-3 rounded-e-md'
            />
          </div>
          <button type='submit' className="bg-az-teal h-[50px] text-white mt-5 lg:mt-0 lg:mx-5 w-full lg:w-40 font-medium text-sm  font-Onest rounded-md">{loading ? 'Loading' : 'Subscribe'}</button>
        </form>
      </div>
      <div className="top !py-10 h-fit">
        <div className="home section">
          <WhiteLogo />
          <p className='text-sm font-normal mb-5 lg:mb-0 w-[290px]'>
            Unlock Efficiency, Accuracy, and Security with Our Cutting-Edge Remittance Platform.
          </p>
          <address className='not-italic text-[#FFFFFFB2] text-[14px] font-normal space-y-1 mt-4 w-[290px]'>
            <p className='text-white font-medium'>{site.company.legalName}</p>
            <p>{site.company.streetAddress}, {site.company.locality}, {site.company.region}.</p>
            <p><a href={site.company.phoneLink}>{site.company.phone}</a></p>
            <p><a href={`mailto:${site.company.email}`}>{site.company.email}</a></p>
          </address>
        </div>
        <div className="home section">
          <h5 className='text-white text-[16px] font-medium'>Home</h5>
          <ul className='text-[#FFFFFFB2] text-[14px] font-normal space-y-2 mt-4'>
            <li><a href="/#hero">Home</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/#pfas">PFAs</a></li>
            <li><a href="/how-it-works">How it Works</a></li>
          </ul>
        </div>
        <div className="resources section">
          <h5 className='text-white text-[16px] font-medium'>Resources</h5>
          <ul className='text-[#FFFFFFB2] text-[14px] font-normal space-y-2 mt-4'>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/useragreement">User Agreement</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><a href={documents.user_manual} target='_blank' rel="noopener noreferrer">User Manual</a></li>
          </ul>
        </div>
        <div className="links section">
          <h5 className='text-white text-[16px] font-medium'>Quick Links</h5>
          <ul className='text-[#FFFFFFB2] text-[14px] font-normal space-y-2 mt-4'>
            <li><a href={appLinks.login}>Login</a></li>
            <li><a href={appLinks.register}>Get Started</a></li>
            <li><a href="/developers">Developer</a></li>
            <li><a href="/#faqs">FAQs</a></li>
          </ul>
        </div>
      </div>
      <div className="bottom h-fit border border-transparent border-t-[#FFFFFF4D] pt-10 gap-6">
        <div className='brand'>
          <p className='text-base font-normal'>{site.company.legalName} &copy; {new Date().getFullYear()}</p>
          <p className='!text-sm font-normal !text-[#FFFFFFB2] leading-relaxed max-w-[560px]'>
            PenSphere (a subsidiary of PayThru) is a{' '}
            <a href={site.pencomPsspList} target="_blank" rel="noopener noreferrer" className='text-az-teal underline underline-offset-2 hover:text-white transition-colors'>PenCom-approved Payment Solution Service Provider</a>
            {' '}on the Pension Contribution Remittance System.
          </p>
        </div>
        <div className="s-media">
          {
            socials.map(({ link, icon, name }) => (
              <a
                key={name}
                href={link}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackAction(link.split('//')[1], 'Social Media Click')}
              >
                <img src={icon} alt="" />
              </a>
            ))
          }
        </div>
      </div>
    </div>
  )
};

export default Footer;
