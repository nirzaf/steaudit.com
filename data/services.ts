import type { ServiceCategory } from '../types/service';

export interface ServiceDataItem {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  titleAr: string;
  descriptionAr: string;
  icon: string;
}

export const services: ServiceDataItem[] = [
  {
    id: 'external-audit',
    category: 'audit',
    title: 'External Audit',
    description: 'Professional and independent examination of financial statements and accounting records.',
    titleAr: 'التدقيق الخارجي',
    descriptionAr: 'فحص مهني ومستقل للقوائم المالية والسجلات المحاسبية.',
    icon: 'FileText',
  },
  {
    id: 'real-time-accounting-software',
    category: 'accounting',
    title: 'Real Time Accounting Software',
    description: 'Modern cloud-based accounting solutions for real-time financial tracking and management.',
    titleAr: 'برمجيات محاسبة فورية',
    descriptionAr: 'حلول محاسبية سحابية حديثة لمتابعة وإدارة مالية لحظية.',
    icon: 'BarChart2',
  },
  {
    id: 'consulting',
    category: 'advisory',
    title: 'Consulting',
    description: 'Expert business advice and strategic consulting services tailored to your needs.',
    titleAr: 'الاستشارات',
    descriptionAr: 'نصائح أعمال استراتيجية وخدمات استشارية مخصصة لاحتياجاتك.',
    icon: 'Lightbulb',
  },
  {
    id: 'financial-statements',
    category: 'accounting',
    title: 'Financial Statements',
    description: 'Comprehensive preparation and analysis of financial statements and reports.',
    titleAr: 'القوائم المالية',
    descriptionAr: 'إعداد وتحليل شامل للقوائم والتقارير المالية.',
    icon: 'Receipt',
  },
  {
    id: 'budgeting',
    category: 'advisory',
    title: 'Budgeting',
    description: 'Strategic budget planning and management to optimize your financial resources.',
    titleAr: 'إعداد الميزانية',
    descriptionAr: 'تخطيط وإدارة استراتيجية للميزانيات لتحسين الموارد المالية.',
    icon: 'Calculator',
  },
  {
    id: 'payroll-services',
    category: 'accounting',
    title: 'Payroll Services',
    description: 'Complete payroll management solutions including salary processing and compliance.',
    titleAr: 'خدمات الرواتب',
    descriptionAr: 'حلول متكاملة لإدارة الرواتب تشمل المعالجة والامتثال.',
    icon: 'CreditCard',
  },
  {
    id: 'investment-strategies',
    category: 'advisory',
    title: 'Investment Strategies',
    description: 'Expert guidance on investment opportunities and portfolio management.',
    titleAr: 'استراتيجيات الاستثمار',
    descriptionAr: 'إرشاد احترافي حول فرص الاستثمار وإدارة المحافظ.',
    icon: 'PieChart',
  },
  {
    id: 'tax-return-filings',
    category: 'audit',
    title: 'Tax Return & Filings',
    description: 'Professional assistance with tax preparation, planning, and compliance.',
    titleAr: 'الإقرارات والتقديمات الضريبية',
    descriptionAr: 'مساعدة مهنية في إعداد الضرائب والتخطيط والامتثال.',
    icon: 'FileText',
  },
  {
    id: 'business-valuation',
    category: 'advisory',
    title: 'Business Valuation',
    description: 'Comprehensive analysis and valuation of business worth and potential.',
    titleAr: 'تقييم الأعمال',
    descriptionAr: 'تحليل شامل لتقييم قيمة الأعمال وإمكاناتها.',
    icon: 'Scale',
  },
  {
    id: 'feasibility-study',
    category: 'advisory',
    title: 'Feasibility Study',
    description: 'Detailed analysis of project viability and potential business opportunities.',
    titleAr: 'دراسة الجدوى',
    descriptionAr: 'تحليل تفصيلي لجدوى المشاريع والفرص التجارية.',
    icon: 'Briefcase',
  },
  {
    id: 'book-keeping',
    category: 'accounting',
    title: 'Book Keeping',
    description: 'Systematic recording and organization of financial transactions.',
    titleAr: 'مسك الدفاتر',
    descriptionAr: 'تسجيل وتنظيم منهجي للمعاملات المالية.',
    icon: 'FileText',
  },
  {
    id: 'financial-management',
    category: 'accounting',
    title: 'Financial Management',
    description: 'Strategic planning and management of financial resources and operations.',
    titleAr: 'الإدارة المالية',
    descriptionAr: 'تخطيط وإدارة استراتيجية للموارد والعمليات المالية.',
    icon: 'Wallet',
  },
  {
    id: 'start-up-assistance',
    category: 'advisory',
    title: 'Start-Up Assistance',
    description: 'Comprehensive support for new business ventures and startups.',
    titleAr: 'دعم الشركات الناشئة',
    descriptionAr: 'دعم شامل للمشاريع والشركات الناشئة الجديدة.',
    icon: 'Lightbulb',
  },
  {
    id: 'erp-consultancy',
    category: 'advisory',
    title: 'ERP Consultancy & Implementation',
    description: 'Expert guidance in selecting and implementing ERP solutions.',
    titleAr: 'استشارات وتنفيذ أنظمة ERP',
    descriptionAr: 'إرشاد خبير في اختيار وتنفيذ حلول تخطيط الموارد المؤسسية.',
    icon: 'BarChart2',
  },
  {
    id: 'risk-assessment-internal-controls',
    category: 'audit',
    title: 'Risk Assessment & Internal Controls',
    description: 'Comprehensive evaluation of business risks and development of robust internal control systems.',
    titleAr: 'تقييم المخاطر والرقابة الداخلية',
    descriptionAr: 'تقييم شامل لمخاطر الأعمال وتطوير أنظمة رقابة داخلية قوية.',
    icon: 'Shield',
  },
];
