---
title: "Transformations"
description: "Các bước chuyển đổi"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chọn chiến lược bối cảnh mô hình</span><span class=\"nav-en\">Choosing Your Model Context Strategy</span></span>"
  link: "/ch14/choosing-your-model-context-strategy"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 15: Chưng cất mô hình (distillation)</span><span class=\"nav-en\">Chapter 15: Distillation</span></span>"
  link: "/ch15/chapter-intro"
---

<BiHeading anchor="transformations" en="Transformations" vi="Các bước chuyển đổi" />

<Parallel>
<template #en>

Like any other aspect of modeling and design, decisions about BOUNDED CONTEXTS are not irrevocable. Inevitably, there will be many cases in which you have to change your initial decision about the boundaries and relationships between BOUNDED CONTEXTS. Generally speaking, breaking up CONTEXTS is pretty easy, but merging them or changing the relationships between them is challenging. I'll describe a few representative changes that are difficult yet important. These transformations are usually much too big to be taken in a single refactoring or possibly even in a single project iteration. For that reason, I've outlined game plans for making these transformations as a series of manageable steps. These are, of course, guidelines that you will have to adapt to your particular circumstances and events.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="transformations-s1" en="Merging CONTEXTS: SEPARATE WAYS ➝ SHARED KERNEL" vi="Merging CONTEXTS: SEPARATE WAYS ➝ SHARED KERNEL" />

<Parallel>
<template #en>

Translation overhead is too high. Duplication is too obvious. There are many motivations for merging BOUNDED CONTEXTS. This is hard to do. It's not too late, but it takes some patience.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Even if your eventual goal is to merge completely to a single CONTEXT with CONTINUOUS INTEGRATION, start by moving to a SHARED KERNEL.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. Evaluate the initial situation. Be sure that the two CONTEXTS are indeed internally unified before beginning to unify them with each other.
2. Set up the process. You'll need to decide how the code will be shared and what the module naming conventions will be. There

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

must be at least weekly integration of the SHARED KERNEL code. And it must have a test suite. Set this up before developing any shared code. (The test suite will be empty, so it should be easy to pass!)

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

3. Choose some small subdomain to start with-something duplicated in both CONTEXTS, but not part of the CORE DOMAIN. This first merger is going to establish the process, so it is best to use something simple and relatively generic or noncritical. Examine the integrations and translations that already exist. Choosing something that is being translated has the advantage of starting out with a proven translation, plus you'll be thinning your translation layer.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

At this point, you have two models that address the same subdomain. There are basically three approaches to merging. You can choose one model and refactor the other CONTEXT to be compatible. This decision can be made wholesale, setting the intention of systematically replacing one CONTEXT'S model and retaining the coherence of a model that was developed as a unit. Or you can choose one piece at a time, presumably ending up with the best of both (but taking care not to end up with a jumble).

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The third option is to find a new model, presumably deeper than either of the originals, capable of assuming the responsibilities of both.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

4. Form a group of two to four developers, drawn from both teams, to work out a shared model for the subdomain. Regardless of how the model is derived, it must be ironed out in detail. This includes the hard work of identifying synonyms and mapping any terms that are not already being translated. This joint team outlines a basic set of tests for the model.
5. Developers from either team take on the task of implementing the model (or adapting existing code to be shared), working out details and making it function. If these developers run into problems with the model, they reconvene the team from step 3 and participate in any necessary revisions of the concepts.
6. Developers of each team take on the task of integrating with the new SHARED KERNEL.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

**7. Remove translations that are no longer needed.**

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

At this point, you will have a very small SHARED KERNEL, with a process in place to maintain it. In subsequent project iterations, repeat steps 3 through 7 to share more. As the processes firm up and the teams gain confidence, you can take on more complicated subdomains, multiple ones at the same time, or subdomains that are in the CORE DOMAIN.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

A note: As you take on more domain-specific parts of the models, you may encounter cases where the two models have conformed to the specialized jargon of different user communities. It is wise to defer merging these into the SHARED KERNEL unless a breakthrough to a deep model has occurred, providing you with a language capable of superseding both specialized ones. An advantage of a SHARED KERNEL is that you can have some of the advantages of CONTINUOUS INTEGRATION while retaining some of the advantages of SEPARATE WAYS.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Those are some guidelines for merging into a SHARED KERNEL. Before going ahead, consider one alternative that satisfies some of the needs addressed by this transformation. If one of the two models is definitely preferred, consider shifting toward it without integrating. Instead of sharing common subdomains, just systematically transfer full responsibility for those subdomains from one BOUNDED CONTEXT to the other by refactoring the applications to call on the model of the more favored CONTEXT, and making any enhancements that model needs. Without any ongoing integration overhead, you have eliminated redundancy. Potentially (but not necessarily), the more favored BOUNDED CONTEXT could eventually take over completely, and you'll have created the same effect as a merger. In the transition (which can be quite long or indefinite), this will have the usual advantages and disadvantages of going SEPARATE WAYS, and you have to weigh them against the pros and cons of a SHARED KERNEL.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="transformations-s2" en="Merging CONTEXTS: SHARED KERNEL ➝ CONTINUOUS INTEGRATION" vi="Merging CONTEXTS: SHARED KERNEL ➝ CONTINUOUS INTEGRATION" />

<Parallel>
<template #en>

If your SHARED KERNEL is expanding, you may be lured by the advantages of full unification of the two BOUNDED CONTEXTS. This is not just a matter of resolving the model differences. You are going to be changing team structures and ultimately the language people speak.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Start by preparing the people and the teams.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. Be sure that all the processes needed for CONTINUOUS INTEGRATION (shared code ownership, frequent integration, and so on) are in place on each team, separately. Harmonize integration procedures on the two teams so that everyone is doing things in the same way.
2. Start circulating team members between teams. This will create a pool of people who understand both models, and will begin to connect the people of the two teams.
3. Clarify the distillation of each model individually. (See Chapter 15.)
4. At this point, confidence should be high enough to begin merging the core domain into the SHARED KERNEL. This can take several iterations, and sometimes temporary translation layers are needed between the newly shared parts and the not-yet-shared parts. Once into merging the CORE DOMAIN, it is best to go pretty fast. It is a high-overhead phase, fraught with errors, and should be shortened as much as possible, taking priority over most new development. But don't take on more than you can handle.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

To merge the CORE models, you have a few choices. You can stick with one model and modify the other to be compatible with it, or you can create a new model of the subdomain and adapt both contexts to use it. Watch out if the two models have been tailored to address distinct user needs. You may need the specialized power of both original models. This calls for developing a deeper model that can supersede both original models. Developing a deeper unifying model is very difficult, but if you are committed to the full merger of the two CONTEXTS, you no longer have the option of multiple dialects. There will be a reward in terms of the clarity of integration of the resulting model and code. Be careful that it doesn't come at the cost of your ability to address the specialized needs of your users.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

5. As the SHARED KERNEL grows, increase the integration frequency to daily and finally to CONTINUOUS INTEGRATION.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

6. As the SHARED KERNEL approaches the point of encompassing all of the two former BOUNDED CONTEXTS, you will find yourself with either one large team or two smaller teams that have a shared code base that they INTEGRATE CONTINUOUSLY, and that trade members back and forth frequently.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="transformations-s3" en="Phasing Out a Legacy System" vi="Phasing Out a Legacy System" />

<Parallel>
<template #en>

All good things must come to an end, even legacy computer software. But it doesn't happen on its own. These old systems can be so woven into the business and other systems that extricating them can take many years. Fortunately, it doesn't have to be done all at once.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The possibilities are too various for me to do more than scratch the surface here. But I'll discuss a common case: An old system that is used daily in the business has been supplemented recently by a handful of more modern systems that communicate with the legacy system through an ANTICORRUPTION LAYER.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

One of the first steps should be to decide on a testing strategy. Automated unit tests should be written for new functionality in the new systems, but phasing out legacy introduces special testing needs. Some organizations run new and old in parallel for some period of time.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

In any given iteration:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. Identify specific functionality of the legacy that could be added to one of the favored systems within a single iteration.
2. Identify additions that will be required in the ANTICORRUPTION LAYER.
3. Implement.
4. Deploy.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes it will be necessary to spend more than one iteration writing equivalent functionality to a unit that can be phased out of the legacy, but still plan the new functions in small, iteration-sized units, only waiting multiple iterations for deployment.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Deployment is another point at which too much variation exists to cover all the bases. It would be nice for development if these small, incremental changes could be rolled out to production, but usually it is necessary to organize bigger releases. The users must be trained to use the new software. A parallel period sometimes must be completed successfully. Many logistical problems will have to be worked out.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Once it is finally running in the field:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

5. Identify any unnecessary parts of the ANTICORRUPTION LAYER and remove them.
6. Consider excising the now-unused modules of the legacy system, though this may not turn out to be practical. Ironically, the better designed the legacy system is, the easier it will be to phase it out. But badly designed software is hard to dismantle a little at a time. It may be possible to just ignore the unused parts until a later time when the remainder has been phased out and the whole thing can be switched off.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Repeat this over and over. The legacy system should become less involved in the business, and eventually it will be possible to see the light at the end of the tunnel and finally switch off the old system. Meanwhile, the ANTICORRUPTION LAYER will alternately shrink and swell as various combinations increase or decrease the interdependence between the systems. All else being equal, of course, you should migrate first those functions that lead to smaller ANTICORRUPTION LAYERS. But other factors are likely to dominate, and you may have to live with some hairy translations during some transitions.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="transformations-s4" en="OPEN HOST SERVICE ➝ PUBLISHED LANGUAGE" vi="OPEN HOST SERVICE ➝ PUBLISHED LANGUAGE" />

<Parallel>
<template #en>

You have been integrating with other systems with a series of ad hoc protocols, but the maintenance burden is mounting as more systems want access, or perhaps the interaction is becoming very difficult to understand. You need to formalize the relationship between the systems with a PUBLISHED LANGUAGE.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. If an industry-standard language is available, evaluate it and use it if at all possible.
2. If no standard or prepublished language is available, then begin by sharpening up the CORE DOMAIN of the system that will serve as the host. (See Chapter 15.)

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

3. Use the CORE DOMAIN as the basis of an interchange language, using a standard interchange paradigm such as XML, if at all possible.
4. Publish the new language to all involved in the collaboration (at least).
5. If a new system architecture is involved, publish that too.
6. Build translation layers for each collaborating system.
7. Switch over.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

At this point, additional collaborators should be able to enter with minimal disruption.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Remember, the PUBLISHED LANGUAGE must be stable, yet you'll still need the freedom to change the host's model as you continue your relentless refactoring. Therefore, do not equate the interchange language and the model of the host. Keeping them close together will reduce translation overhead, and you may choose to make your host a CONFORMIST. But reserve the right to beef up the translation layer and diverge if the cost-benefit trade-off favors that.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Project leaders should define BOUNDED CONTEXTS based on functional integration requirements and relationships of development teams. Once BOUNDED CONTEXTS and a CONTEXT MAP are explicitly defined and respected, then logical consistency should be protected. Related communication problems will at least be exposed so they can be dealt with.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

However, sometimes model contexts, whether consciously bounded or naturally occurring, are misapplied to solve problems other than logical inconsistency within a system. The team may find that the model of a large CONTEXT seems too complex to comprehend as a whole, or to analyze completely. By choice or by chance, this often leads to breaking down the CONTEXTS into more manageable pieces. This fragmentation leads to lost opportunities. Now, it is worth scrutinizing a decision to establish a large model in a broad CONTEXT, and if it is not organizationally or politically possible to keep together, if it is in reality fragmenting, then redraw the map and define boundaries you can keep. But if a large BOUNDED CONTEXT addresses compelling integration needs, and if it seems feasible apart from the complexity of the model itself, then breaking up the CONTEXT may not be the best answer.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

There are other means of making large models tractable that should be considered before making this sacrifice. The next two chapters focus on managing complexity within a big model by applying two more broad principles: distillation and large-scale structure.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

