'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Zap, Users, Globe, Lock, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose TestSite',
  sectionSubtitle: 'Powerful features designed to accelerate your success',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: 'security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and security protocols to protect your data with advanced threat detection and monitoring.',
      badge: 'Secure',
    },
    {
      id: 'performance',
      icon: 'Zap',
      title: 'Lightning Fast',
      description:
        'Optimized performance with global CDN delivery, ensuring your applications load instantly anywhere in the world.',
      badge: 'Fast',
    },
    {
      id: 'collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Seamless team workflows with real-time collaboration tools, project management, and integrated communication.',
      badge: 'Teamwork',
    },
    {
      id: 'global',
      icon: 'Globe',
      title: 'Global Scale',
      description:
        'Deploy and scale globally with our distributed infrastructure supporting millions of users worldwide.',
      badge: 'Scalable',
    },
    {
      id: 'privacy',
      icon: 'Lock',
      title: 'Privacy First',
      description:
        'Complete data privacy with GDPR compliance, zero-knowledge architecture, and transparent data handling.',
      badge: 'Private',
    },
    {
      id: 'innovation',
      icon: 'Rocket',
      title: 'Cutting Edge',
      description:
        'Stay ahead with the latest technology stack, AI-powered features, and continuous innovation updates.',
      badge: 'Advanced',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Shield,
      Zap,
      Users,
      Globe,
      Lock,
      Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-muted/30 rounded-2xl p-8 sm:p-12 border border-border">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to transform your workflow?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of teams already using our platform to build better products faster.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
