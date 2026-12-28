import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/site';
import { PricingCards } from '@/components/pricing-cards';
import { FinalCTA } from '@/components/site-layout';
export const Route=createFileRoute('/pricing')({head:()=>pageHead('Pricing','Classic $300, Advanced $500, Premium $800. Thoughtful website packages for small businesses.'),component:Pricing});
function Pricing(){return <main><section className="page-intro container centered"><span className="eyebrow">GOOD DESIGN. DOWN-TO-EARTH PRICING.</span><h1>Your next chapter.<br/><span className="text-primary">A clear starting point.</span></h1><p>Pick the space your business needs. We’ll help you make it your own.</p></section><section className="container"><PricingCards/></section><section className="pricing-explainer container"><h2>Start with a preview, not a commitment.</h2><p>Tell us about your business and we’ll explore what your website could look like. We’ll agree on the scope, timing, and any additional costs before moving forward.</p></section><FinalCTA/></main>}
