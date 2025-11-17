import PricingTier from "../components/PricingTier"
const PricingSection = () => {
  const pricingTiers = [
    {
      id: 1,
      name: "Starter",
      price: "$29",
      description: "Perfect for beginners entering the forex market.",
      features: [
        "1 Active Trade",
        "Basic Market Analysis",
        "Email Support",
        "Mobile App Access"
      ],
      isPopular: false
    },
    {
      id: 2,
      name: "Professional",
      price: "$79",
      description: "Ideal for active traders seeking advanced tools.",
      features: [
        "Unlimited Trades",
        "Advanced Analytics",
        "Priority Support",
        "Real-time Data",
        "Risk Management Tools"
      ],
      isPopular: true
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Custom",
      description: "Tailored solutions for institutional traders.",
      features: [
        "Dedicated Account Manager",
        "Custom Integrations",
        "API Access",
        "White-label Solutions",
        "24/7 Premium Support"
      ],
      isPopular: false
    }
  ];

  return (
    <section className="container mx-auto px-4 py-24  ">
      {/*Title*/}
      <div className="max-w-2xl mx-auto text-center mb-12">
         <h2 className="text-5xl md:text-6xl mb-6 clash-display">
            Choose Your <span className="grad-1 clash-display">Trading Plan</span>
         </h2>
         <p className="text-lg text-zinc-300/80">
            Select the perfect trading plan with advanced features and competitive fees
         </p>
      </div>

      {/*pricing Cards*/}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/*Pricing Tiers*/}
      {
        pricingTiers.map((tier) => (
          <PricingTier key={tier.id} isPopular={tier.isPopular} name={tier.name} 
          price={tier.price} description={tier.description} features={tier.features}/>  
        )) 
      }

      </div>
    </section>
  )
}

export default PricingSection