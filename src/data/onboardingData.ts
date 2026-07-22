export interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  image: any; // require('../../assets/images/xxx.png')
}

const onboardingData: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Take control of your money!',
    description:
      'Track your income, monitor your spending, and build healthier financial habits at home.',
    image: require('../../assets/images/slide1.png'),
  },
  {
    id: '2',
    title: 'Budget without the guesswork',
    description:
      'Automatically organize your expenses into designated categories every month.',
    image: require('../../assets/images/slide2.png'),
  },
  {
    id: '3',
    title: 'Turn your goals into reality',
    description:
      'Create savings goals for your projects, emergencies, and everything in between.',
    image: require('../../assets/images/slide3.png'),
  },
  {
    id: '4',
    title: 'Get smarter with every transaction',
    description:
      'Receive personalized insights that help you spend and save smarter, faster.',
    image: require('../../assets/images/slide4.png'),
  },
  {
    id: '5',
    title: 'Your financial journey starts now',
    description: 'Set up your account and get started managing your money the smart way.',
    image: require('../../assets/images/slide5.png'),
  },
];

export default onboardingData;
