import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'Drag & drop your assets. We auto-optimize formats and sizes.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation',
        desc: 'Optimized models deliver output in seconds with fidelity.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Bring products shots to life with short form video generation.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'Try the plan at low cost.',
        credits: 25,
        features: [
            '25 credits',
            'Standard quality',
            'No Watermark',
            'Slow generation speed',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '$29',
        desc: 'Creator & small teams.',
        credits: 80,
        features: [
            '80 Credits',
            'HD quality',
            'No watermark',
            'Video Generation',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'Ultra',
        name: 'Ultra',
        price: '$99',
        desc: 'Scale across teams and agencies.',
        credits: 300,
        features: [
            '300 Credits',
            'FHD quality',
            'No watermark',
            'Fast generation speed',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'How does the AI generation work?',
        answer: 'We leverage state-of-the-art diffusion models trained on millions of product images to blend your product into realistic scenes while preserving details, lighting and reflections.'
    },
    {
        question: 'Do I own the rights to the generated images?',
        answer: 'Yes. You have full commercial rights to all images and videos generated through our platform. We do not claim any ownership over your content.'
    },
    {
        question: 'Can I cancel my subscription anytime?',
        answer: 'Yes. You can cancel your subscription at any time from your account settings.'
    },
    {
        question: 'What input format do you support?',
        answer: 'We accept JPG, PNG and WEBP. Outputs are high-resolution PNG, and MP4s optimized for social media platform.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "LinkedIn", url: "https://www.linkedin.com/in/rtushar2708/" },
            { name: "GitHub", url: "https://github.com/rtushar2708" },
            { name: "Twitter", url: "#" }
        ]
    }
];