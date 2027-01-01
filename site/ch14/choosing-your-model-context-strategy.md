---
title: "Choosing Your Model Context Strategy"
description: "Chọn chiến lược bối cảnh mô hình"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thống nhất &quot;con voi&quot;</span><span class=\"nav-en\">Unifying an Elephant</span></span>"
  link: "/ch14/unifying-an-elephant"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các bước chuyển đổi</span><span class=\"nav-en\">Transformations</span></span>"
  link: "/ch14/transformations"
---

<BiHeading anchor="choosing-your-model-context-strategy" en="Choosing Your Model Context Strategy" vi="Chọn chiến lược bối cảnh mô hình" />

<Parallel>
<template #en>

It is important always to draw the CONTEXT MAP to reflect the current situation at any given time. Once that's done, though, you may very well want to change that reality. Now you can begin to consciously choose CONTEXT boundaries and relationships. Here are some guidelines.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Figure 14.12 One context: deeper model

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s1" en="Team Decision or Higher" vi="Team Decision or Higher" />

<Parallel>
<template #en>

First, teams have to make decisions about where to define BOUNDED CONTEXTS and what sort of relationships to have between them. Teams have to make these decisions, or at least the decisions have to be propagated to the entire team and understood by everyone. In fact, such decisions often involve agreements beyond your own team. On the merits, decisions about whether to expand or to partition BOUNDED CONTEXTS should be based on the cost-benefit trade-off between the value of independent team action and the value of direct and rich integration. In practice, political relationships between teams often determine how systems are integrated. A technically advantageous unification may be impossible because of reporting structure. Management may dictate an unwieldy merger. You won't always get what you want, but at least you may be able to assess and communicate something of the cost incurred, and take steps to mitigate it. Start with a realistic CONTEXT MAP and be pragmatic in choosing transformations.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s2" en="Putting Ourselves in Context" vi="Putting Ourselves in Context" />

<Parallel>
<template #en>

When we are working on a software project, we are interested primarily in the parts of the system our team is changing (the "system under design") and secondarily in the systems it will communicate with. In a typical case, the system under design is going to get carved into one or two BOUNDED CONTEXTS that the main development teams will be working on, perhaps with another CONTEXT or two in a supporting role. In addition to that are the relationships between these CONTEXTS and the external systems. This is a simple, typical view, to give some rough expectation for what you are likely to encounter.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

We really are part of that primary CONTEXT we are working in, and that is bound to be reflected in our CONTEXT MAP. This isn't a problem if we are aware of the bias and are mindful of when we step outside the limits of that MAP's applicability.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s3" en="Transforming Boundaries" vi="Transforming Boundaries" />

<Parallel>
<template #en>

There are an unlimited variety of situations and an unlimited number of options for drawing the boundaries of BOUNDED CONTEXTS. But typically the struggle is to balance some subset of the following forces:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s4" en="Favoring Larger BOUNDED CONTEXTS" vi="Favoring Larger BOUNDED CONTEXTS" />

<Parallel>
<template #en>

- Flow between user tasks is smoother when more is handled with a unified model.
- It is easier to understand one coherent model than two distinct ones plus mappings.
- Translation between two models can be difficult (sometimes impossible).
- Shared language fosters clear team communication.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s5" en="Favoring Smaller BOUNDED CONTEXTS" vi="Favoring Smaller BOUNDED CONTEXTS" />

<Parallel>
<template #en>

- Communication overhead between developers is reduced.
- CONTINUOUS INTEGRATION is easier with smaller teams and code bases.
- Larger contexts may call for more versatile abstract models, requiring skills that are in short supply.
- Different models can cater to special needs or encompass the jargon of specialized groups of users, along with specialized dialects of the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Deep integration of functionality between different BOUNDED CONTEXTS is impractical. Integration is limited to those parts of one model that can be rigorously stated in terms of the other model, and even this level of integration may take considerable effort. This makes sense when there will be a small interface between two systems.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s6" en="Accepting That Which We Cannot Change: Delineating the External Systems" vi="Accepting That Which We Cannot Change: Delineating the External Systems" />

<Parallel>
<template #en>

It is best to start with the easiest decisions. Some subsystems will clearly not be in any BOUNDED CONTEXT of the system under development. Examples would be major legacy systems that you are not immediately replacing and external systems that provide services you'll need. You can identify these immediately and prepare to segregate them from your design.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Here we must be careful about our assumptions. It is convenient to think of each of these systems as constituting its own BOUNDED CONTEXT, but most external systems only weakly meet the definition. First, a BOUNDED CONTEXT is defined by an intention to unify the model within certain boundaries. You may have control of maintenance of the legacy system, in which case you can declare the intention, or the legacy team may be well coordinated and be carrying out an informal form of CONTINUOUS INTEGRATION, but don't take it for granted. Check into it, and if the development is not well integrated, be particularly cautious. It is not unusual to find semantic contradictions in different parts of such systems.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s7" en="Relationships with the External Systems" vi="Relationships with the External Systems" />

<Parallel>
<template #en>

There are three patterns that can apply here. First, to consider SEPARATE WAYS. Yes, you wouldn't have included them if you didn't need integration. But be really sure. Would it be sufficient to give the user easy access to both systems? Integration is expensive and distracting, so unburden your project as much as you can.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

If the integration is really essential, you can choose between two extremes: CONFORMIST or ANTICORRUPTION LAYER. It is not fun to be a CONFORMIST. Your creativity and your options for new functionality will be limited. In building a major new system, it is unlikely to be practical to adhere to the model of a legacy or external system (after all, why are you building a new system?). However, sticking with the legacy model may be appropriate in the case of peripheral extensions to a large system that will continue to be the dominant system. Examples of this choice include the lightweight decisionsupport tools that are often written in Excel or other simple tools. If your application is really an extension to the existing system and your interface with that system is going to be large, the translation between CONTEXTS can easily be a bigger job than the application functionality itself. And there is still some room for good design work, even though you have placed yourself in the BOUNDED CONTEXT of the other system. If there is a discernable domain model behind the other system, you can improve your implementation by making that model more explicit than it was in the old system, just as long as you strictly conform to the old model. If you decide on a CONFORMIST design, you must do it wholeheartedly. You restrict yourself to extension only, with no modification of the existing model.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

When the functionality of the system under design is going to be more involved than an extension to an existing system, where your interface to the other system is small, or where the other system is very badly designed, you'll really want your own BOUNDED CONTEXT, which means building a translation layer, or even an ANTICORRUPTION LAYER.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s8" en="The System Under Design" vi="The System Under Design" />

<Parallel>
<template #en>

The software your project team is actually building is the system under design. You can declare BOUNDED CONTEXTS within this zone and apply CONTINUOUS INTEGRATION within each to keep them unified. But how many should you have? What relationships should they have to each other? The answers are less cut and dried than with the external systems because we have more freedom and control.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

It could be quite simple: a single BOUNDED CONTEXT for the entire system under design. For example, this would be a likely choice for a team of fewer than ten people working on highly interrelated functionality.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

As the team grows larger, CONTINUOUS INTEGRATION may become difficult (although I have seen it maintained for somewhat larger teams). You may look for a SHARED KERNEL and break off relatively independent sets of functionality into separate BOUNDED CONTEXTS, each with fewer than ten people. If all of the dependencies between two of these go in one direction, you could set up CUSTOMER/SUPPLIER DEVELOPMENT TEAMS.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

You may recognize that the mind-sets of two groups are so different that their modeling efforts constantly clash. It may be that they actually need quite different things from the model, it may be just a difference in background knowledge, or it may be a result of the management structure the project is embedded in. If the cause of the clash is something you can't change, or don't want to change, you may choose to allow the models to go SEPARATE WAYS. Where integration is needed, a translation layer can be developed and maintained jointly by the two teams as the single point of CONTINUOUS INTEGRATION. This is in contrast with integration with external systems, where the ANTICORRUPTION LAYER typically has to accommodate the other system as is and without much support from the other side.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Generally speaking, there is a correspondence of one team per BOUNDED CONTEXT. One team can maintain multiple BOUNDED CONTEXTS, but it is hard (though not impossible) for multiple teams to work on one together.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s9" en="Catering to Special Needs with Distinct Models" vi="Catering to Special Needs with Distinct Models" />

<Parallel>
<template #en>

Different groups within the same business have often developed their own specialized terminologies, which may have diverged from one another. These local jargons may be very precise and tailored to their needs. Changing them (for example, by imposing a standardized, enterprise-wide terminology) requires extensive training and analysis to resolve the differences. Even then, the new terminology may not serve as well as the finely tuned version they already had.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

You may decide to cater to these special needs in separate BOUNDED CONTEXTS, allowing the models to go SEPARATE WAYS, except for CONTINUOUS INTEGRATION of translation layers. Different dialects of the UBIQUITOUS LANGUAGE will evolve around these models and the specialized jargon they are based on. If the two dialects have a lot of overlap, a SHARED KERNEL may provide the needed specialization while minimizing the translation cost.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Where integration is not needed, or is relatively limited, this allows continued use of customary terminology and avoids corruption of the models. It also has its costs and risks.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

- The loss of shared language will reduce communication.
- There is extra overhead in integration.
- There will be some duplication of effort, as different models of the same business activities and entities evolve.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

But perhaps the biggest risk is that it can become an argument against change and a justification for any quirky, parochial model. How much do you need to tailor this individual part of the system to meet specialized needs? Most important, how valuable is the particular jargon of this user group? You have to weigh the value of more independent action of teams against the risks of translation, keeping an eye out for rationalizing terminology variations that have no value.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes a deep model emerges that can unify these distinct languages and satisfy both groups. The catch is that deep models emerge later in the life cycle, after a lot of development and knowledge crunching, if at all. You can't plan on a deep model; you just have to accept the opportunity when it arises, change your strategy, and refactor.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Keep in mind that, where integration requirements are extensive, the cost of translation goes way up. Some coordination of the teams, from the pinpoint modifications of one object that has a complicated translation ranging up to a SHARED KERNEL, can make translation easier while still not requiring full unification.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s10" en="Deployment" vi="Deployment" />

<Parallel>
<template #en>

Coordinating the packaging and deployment of complex systems is one of those boring tasks that are almost always a lot harder than they look. The choice of BOUNDED CONTEXT strategy has an impact on the deployment. For example, when CUSTOMER/SUPPLIER TEAMS deploy new versions, they have to coordinate with each other to release versions that have been tested together. Both code and data migrations have to work in these combinations. In a distributed system, it may help to keep the translation layers between CONTEXTS together within a single process, so that you don't have multiple versions coexisting.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Even deployment of the components of a single BOUNDED CONTEXT can be challenging when data migration takes time or when distributed systems can't be updated instantaneously, resulting in two versions of the code and data coexisting.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Many technical considerations come into play depending on the deployment environment and technology. But the BOUNDED CONTEXT relationships can point you toward the hot spots. The translation interfaces have been marked out.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The feasibility of a deployment plan should feed back into the drawing of the CONTEXT boundaries. When two CONTEXTS are bridged by a translation layer, one CONTEXT can be updated just so a new translation layer provides the same interface to the other CONTEXT. A SHARED KERNEL imposes a much greater burden of coordination, not just in development but also in deployment. SEPARATE WAYS can make life much simpler.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Figure 14.13 The relative demands of CONTEXT relationship patterns

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="choosing-your-model-context-strategy-s11" en="The Trade-off" vi="The Trade-off" />

<Parallel>
<template #en>

To sum up these guidelines, there is a range of strategies for unifying or integrating models. In general terms, you will trade off the benefits of seamless integration of functionality against the additional effort of coordination and communication. You trade more independent action against smoother communication. More ambitious unification requires control over the design of the subsystems involved.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-076.png" alt="illustration" />

<BiHeading anchor="choosing-your-model-context-strategy-s12" en="When Your Project Is Already Under Way" vi="When Your Project Is Already Under Way" />

<Parallel>
<template #en>

Most likely, you are not starting a project but are looking to improve a project that is already under way. In this case, the first step is to define BOUNDED CONTEXTS according to the way things are now. This is crucial. To be effective, the CONTEXT MAP must reflect the true practice of the teams, not the ideal organization you might decide on by following the guidelines just described.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Once you have delineated your true current BOUNDED CONTEXTS and described the relationships they currently have, the next step is to tighten up the team's practices around that current organization. Improve your CONTINUOUS INTEGRATION within the CONTEXTS. Refactor any stray translation code into your ANTICORRUPTION LAYERS. Name the existing BOUNDED CONTEXTS and make sure they are in the UBIQUITOUS LANGUAGE of the project.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Now you are ready to consider changes to the boundaries and relationships themselves. These changes will naturally be driven by the same principles I've already described for a new project, but they will have to be bitten off in small pieces, chosen pragmatically to give the most value for the least effort and disruption.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The next section discusses how to go about actually making changes to your CONTEXT boundaries once you have decided to.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

