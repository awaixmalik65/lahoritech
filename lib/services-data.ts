export interface Service {
  id: string
  title: string
  shortDesc: string
  icon: string
  fullDesc: string
  features: string[]
}

export const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    icon: '⚡',
    shortDesc: 'Custom, high-performance websites built for conversions.',
    fullDesc: 'We craft bespoke websites that drive real business results. From landing pages to complex web applications, our team leverages Next.js, React, and modern architecture to deliver scalable, secure, and lightning-fast digital experiences.',
    features: ['Custom CMS Integration', 'SEO-Optimized Architecture', 'Performance Tuned (Core Web Vitals)', 'Mobile-First Responsive Design'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    icon: '✦',
    shortDesc: 'Pixel-perfect interfaces that users love.',
    fullDesc: 'Our design team creates intuitive, visually stunning interfaces grounded in user research. Every pixel is intentional — from wireframes to high-fidelity prototypes, we design experiences that convert visitors into loyal customers.',
    features: ['User Research & Personas', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: '◈',
    shortDesc: 'Data-driven campaigns that grow your reach.',
    fullDesc: 'From SEO to paid advertising, we build and execute full-funnel digital marketing strategies tailored to your industry. We measure everything and optimize relentlessly to maximize your ROI.',
    features: ['SEO & Content Strategy', 'Google & Meta Ads', 'Social Media Management', 'Analytics & Reporting'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity as a Service',
    icon: '⬡',
    shortDesc: 'Enterprise-grade security for your digital assets.',
    fullDesc: 'Our CaaS offering provides continuous monitoring, vulnerability assessments, and incident response. We protect your business with the same tools used by Fortune 500 companies, at a fraction of the cost.',
    features: ['24/7 Threat Monitoring', 'Penetration Testing', 'Compliance Audits (SOC2, HIPAA)', 'Incident Response'],
  },
  {
    id: 'saas',
    title: 'Software as a Service',
    icon: '◎',
    shortDesc: 'Custom SaaS platforms built to scale.',
    fullDesc: 'We design, develop, and launch SaaS products from the ground up — including multi-tenancy architecture, subscription billing, user dashboards, and API integrations. Your idea, our execution.',
    features: ['Multi-Tenant Architecture', 'Stripe/Payment Integration', 'Admin Dashboards', 'API Development'],
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Solutions',
    icon: '◇',
    shortDesc: 'Online stores that drive sales around the clock.',
    fullDesc: 'From Shopify customization to fully custom ecommerce platforms, we build stores that convert. We handle UX optimization, payment gateways, inventory systems, and everything in between.',
    features: ['Shopify & WooCommerce', 'Custom Checkout Flows', 'Inventory Management', 'Conversion Optimization'],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    icon: '✧',
    shortDesc: 'Brand identities that command attention.',
    fullDesc: 'From logo design to full brand identity systems, our designers create visuals that are instantly recognizable and consistently applied across all touchpoints — digital and print.',
    features: ['Logo & Brand Identity', 'Print & Digital Collateral', 'Social Media Graphics', 'Brand Guidelines'],
  },
  {
    id: 'remote-work',
    title: 'Remote Work Infrastructure',
    icon: '⬢',
    shortDesc: 'Seamless remote operations for modern teams.',
    fullDesc: 'We design and implement complete remote work ecosystems — secure VPNs, cloud workspaces, collaboration tools, and IT support. Your team works efficiently from anywhere in the world.',
    features: ['Cloud Workspace Setup', 'VPN & Security', 'Collaboration Tools (Slack, Teams)', '24/7 IT Support'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: '◉',
    shortDesc: 'Turn your data into competitive advantage.',
    fullDesc: 'We build data pipelines, dashboards, and analytics platforms that give you real-time visibility into your business. From Google Analytics to custom BI tools, we make your data actionable.',
    features: ['BI Dashboards', 'Data Pipeline Engineering', 'Predictive Analytics', 'Google Analytics & GA4 Setup'],
  },
]
