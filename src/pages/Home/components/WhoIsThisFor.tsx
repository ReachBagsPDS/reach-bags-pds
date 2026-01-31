const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-e6f6a5">
      <div className="container mx-auto px-4 max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-primary">
          Who Is REACH Bags PDS For?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          REACH Bags PDS is ideal wherever bag patterns must be created and
          modified digitally to save development time, reduce errors, and cut
          material wastage.
        </p>

        {/* Bag manufacturers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Bag and luggage manufacturers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Factories producing backpacks, school bags, handbags, laptop
              bags, duffels, and trolleys at small, medium, or large scale.
            </li>
            <li>
              Units wanting standardized digital pattern libraries so new
              colourways, sizes, and style variants can be developed quickly.
            </li>
          </ul>
        </div>

        {/* OEM / ODM */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            OEM / ODM suppliers to global brands
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Manufacturers developing and producing bags for international
              brands and retailers under OEM/ODM contracts.
            </li>
            <li>
              Product development teams needing accurate, shareable digital
              patterns to align quickly with buyers and reduce prototype and
              sample iterations.
            </li>
          </ul>
        </div>

        {/* Freelancers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Freelance pattern makers and design studios
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Independent professionals offering bag pattern design and
              grading services to multiple factories and brands.
            </li>
            <li>
              Studios specializing in technical development that convert
              designer concepts into production-ready digital patterns.
            </li>
          </ul>
        </div>

        {/* Training */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Training institutes and skill centres
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Universities, polytechnics, fashion and accessory design
              schools, and skill centres teaching digital bag pattern design
              and grading.
            </li>
            <li>
              Training centres that also run commercial pattern services
              using REACH Bags PDS as their core platform.
            </li>
          </ul>
        </div>

        {/* NGOs */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Non-profits and social enterprises in bags
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              NGOs and social enterprises working with women, youth, and
              marginalized groups to run bag-making micro-enterprises.
            </li>
            <li>
              Organizations using digital patterns along with training and
              market linkages to enable wage and self-employment in the bags
              value chain.
            </li>
          </ul>
        </div>

        {/* E-commerce */}
        <div>
          <h3 className="text-xl font-bold mb-3 text-primary">
            E-commerce and D2C bag brands
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Online-first and D2C bag labels that iterate rapidly on designs
              and need robust digital pattern management to keep development
              lean.
            </li>
            <li>
              Brands collaborating with multiple manufacturing partners and
              using shared digital patterns to ensure consistent quality
              across suppliers.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default WhoIsThisFor;
