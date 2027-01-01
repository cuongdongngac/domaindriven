---
title: "CONTEXT MAP"
description: "Bản đồ Context"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tích hợp liên tục</span><span class=\"nav-en\">CONTINUOUS INTEGRATION</span></span>"
  link: "/ch14/continuous-integration"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quan hệ giữa các Bounded Context</span><span class=\"nav-en\">Relationships Between BOUNDED CONTEXTS</span></span>"
  link: "/ch14/relationships-between-bounded-contexts"
---

<BiHeading anchor="context-map" en="CONTEXT MAP" vi="Bản đồ Context" />

<img class="fig-inline" src="/figs/ch14/misc-062.png" alt="illustration" />

<Parallel>
<template #en>

An individual BOUNDED CONTEXT still does not provide a global view. The context of other models may still be vague and in flux.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-063.png" alt="illustration" />

<Parallel>
<template #en>

People on other teams won't be very aware of the CONTEXT bounds and will unknowingly make changes that blur the edges or complicate the interconnections. When connections must be made between different contexts, they tend to bleed into each other.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Code reuse between BOUNDED CONTEXTS is a hazard to be avoided. Integration of functionality and data must go through a translation. You can reduce confusion by defining the relationship between the different contexts and creating a global view of all the model contexts on the project.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

A CONTEXT MAP is in the overlap between project management and software design. The natural course of events is for the boundaries to follow the contours of team organization. People who work closely will naturally share a model context. People on different teams, or those that don't talk, even if they are on the same team, will split off into different contexts. Physical office space can have an impact too, as team members on opposite ends of a building-not to mention different cities-will probably diverge without extra integration effort. Most project managers intuitively recognize these factors and broadly organize teams around subsystems. But the interrelationship between team organization and software model and design is still not prominent enough. Both managers and team members need a clear view into the ongoing conceptual subdivision of the software model and design.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Identify each model in play on the project and define its BOUNDED CONTEXT. This includes the implicit models of nonobject-oriented subsystems. Name each BOUNDED CONTEXT, and make the names part of the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Describe the points of contact between the models, outlining explicit translation for any communication and highlighting any sharing.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

**Map the existing terrain. Take up transformations later.**

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Within each BOUNDED CONTEXT, you will have a coherent dialect of the UBIQUITOUS LANGUAGE. The names of the BOUNDED CONTEXTS will themselves enter that LANGUAGE so that you can speak unambiguously about the model of any part of the design by making your CONTEXT clear.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The MAP does not have to be documented in any particular form. I find diagrams like the ones in this chapter to be helpful in visualizing and communicating the map. Others may prefer a more textual description or a different graphical representation. In some situations, discussion among teammates may be sufficient. The level of detail can vary according to need. Whatever form the MAP takes, it must be shared and understood by everyone on the project. It must provide a clear name for each BOUNDED CONTEXT, and it must make the points of contact and their natures clear.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The relationships between BOUNDED CONTEXTS take many forms depending on both design issues and project organizational issues. Later, this chapter will lay out various patterns of relationships between CONTEXTS that are effective in different situations, and that can provide terms to describe the relationships you find in your own MAP. Keeping in mind that the CONTEXT MAP always represents the situation as it stands, the relationships you find may not fit these patterns initially. If they fall close, you may wish to use the pattern name, but don't force it. Just describe the relationships you find. Later you can begin to migrate toward more standardized relationships.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Figure 14.2

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

So, what do you do if you've discovered a splinter-a model that is completely entangled but contains inconsistencies? Put a dragon on the map and finish describing everything. Then, with an accurate global view, address the points of confusion. A minor splinter can be repaired, and processes can be put in place to shore it up. If a relationship is vague, you can choose the nearest pattern and move toward it. Your first order of business is to arrive at a clear CONTEXT MAP, and this may mean fixing real problems you have found. But don't let this necessary repair lead to wholesale reorganization. Until you have an unambiguous CONTEXT MAP that places all your work into some BOUNDED CONTEXT, with explicit relationships between all connected models, change only the outright contradictions.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Once you have a coherent CONTEXT MAP, you'll see things you want to change. You can make considered changes to the organization of teams or to the design. Remember, don't change the map until the change in reality is done.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="context-map-s1" en="Example" vi="Example" />

<BiHeading anchor="context-map-s2" en="Two CONTEXTS in a Shipping Application" vi="Two CONTEXTS in a Shipping Application" />

<Parallel>
<template #en>

We return again to the shipping system. One of the application's major features was to be the automatic routing of cargos at booking time. The model was something like this:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-064.png" alt="illustration" />

<Parallel>
<template #en>

The Routing Service is a SERVICE that encapsulates a mechanism behind an INTENTION-REVEALING INTERFACE made up of SIDEEFFECT-FREE FUNCTIONS. The results of those functions are characterized with ASSERTIONS.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. The interface declares that when a Route Specification is passed in, an Itinerary will be returned.
2. The ASSERTION states that the returned Itinerary will satisfy the Route Specification that was passed in.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Nothing is stated about how this very difficult task is performed. Now let's go behind the curtain to see the mechanism.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Initially on the project on which this example is based, I was too dogmatic about the internals of the Routing Service. I wanted the actual routing operation to be done with an extended domain model that would represent vessel voyages and directly relate them to the Legs in the Itinerary. But the team working on the routing problem pointed out that, to make it perform well and to draw on well-established algorithms, the solution needed to be implemented as an optimized network, with each leg of a voyage represented as an element in a matrix. They insisted on a distinct model of shipping operations for this purpose.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

They were clearly right about the computational demands of the routing process as then designed, and so, lacking any better idea, I yielded. In effect, we created two separate BOUNDED CONTEXTS, each of which had its own conceptual organization of shipping operations. (See Figure 14.3.)

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Our requirement was to take a Routing Service request, translate it into terms the Network Traversal Service could understand, then take the result and translate it into the form a Routing Service is expected to give.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

This means it was not necessary to map everything in these two models, but only to be able to make two specific translations:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Route Specification➝List of location codes

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

List of Node IDs ➝ Itinerary

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

To do this, we have to look at the meaning of an element of one model and figure out how to express it in terms of the other.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<figure id="fig-14-4" data-figs="14.4">
  <img src="/figs/ch14/fig-14-4.png" alt="Fig. 14.4" />
  <figcaption><strong>Fig. 14.4</strong> Translation of a query to the Network Traversal Service<br><strong>Hình 14.4</strong> <em>(chưa dịch) Translation of a query to the Network Traversal Service</em></figcaption>
</figure>

<Parallel>
<template #en>

Starting with the first translation (Route Specification ➝ List of location codes), we have to think about the meaning of the sequence of locations in the list. The first in the list will be the beginning of the path, which will then be forced to pass through each location in turn until it reaches the last location in the list. So the origin and destination are the first and last in the list, with the customs clearance location (if there is one) in the middle.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch14/misc-065.png" alt="illustration" />

<Parallel>
<template #en>

(Mercifully, the two teams used the same location codes, so we don't have to deal with that level of translation.)

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Notice that the reverse translation would be ambiguous, because the network traversal input allows any number of intermediate points, not just one specifically designated as customs clearance point. Fortunately, this is no problem because we don't need to translate in that direction, but it gives a glimpse of why some translations are impossible.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Now, let's translate the result (List of Node IDs ➝ Itinerary). We'll assume that we can use a REPOSITORY to look up the Node and Shipping Operation objects based on the Node IDs we receive. So, how do those Nodes map to Legs? Based on the operationTypeCode, we can break the list of Nodes into departure/arrival pairs. Each pair then relates to one Leg.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<figure id="fig-14-5" data-figs="14.5">
  <img src="/figs/ch14/fig-14-5.png" alt="Fig. 14.5" />
  <figcaption><strong>Fig. 14.5</strong> Translation of a route found by the Network Traversal Service<br><strong>Hình 14.5</strong> <em>(chưa dịch) Translation of a route found by the Network Traversal Service</em></figcaption>
</figure>

<Parallel>
<template #en>

The attributes for each Node pair would be mapped as follows:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

departureNode.shippingOperation.vesselVoyageId ➝

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
leg.vesselVoyageId departureNode.shippingOperation.date ➝ leg.loadDate departureNode.locationCode ➝ leg.loadLocationCode arrivalNode.shippingOperation.date ➝ leg.unloadDate arrivalNode.locationCode ➝ leg.unloadLocationCode
```

<Parallel>
<template #en>

This is the conceptual translation map between these two models. Now we have to implement something that can do the translation for us. In a simple case like this, I typically create an object for the purpose, and then find or create another object to provide the service to the rest of our subsystem.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<figure id="fig-14-6" data-figs="14.6">
  <img src="/figs/ch14/fig-14-6.png" alt="Fig. 14.6" />
  <figcaption><strong>Fig. 14.6</strong> A two-way translator<br><strong>Hình 14.6</strong> <em>(chưa dịch) A two-way translator</em></figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="14.7">Figure 14.7</FigRef>

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

This is the one object that both teams have to work together to maintain. The design should make it very easy to unit-test, and it would be a particularly good idea for the teams to collaborate on a test suite for it. Other than that, they can go their separate ways.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<figure id="fig-14-7" data-figs="14.7">
  <img src="/figs/ch14/fig-14-7.png" alt="Fig. 14.7" />
  <figcaption><strong>Fig. 14.7</strong> <br><strong>Hình 14.7</strong> <em>(chưa dịch)</em></figcaption>
</figure>

<Parallel>
<template #en>

The Routing Service implementation now becomes a matter of delegating to the Translator and the Network Traversal Service. Its single operation would look something like this:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Itinerary route(RouteSpecification spec) {
    Booking_TransportNetwork_Translator translator = new Booking_TransportNetwork_Translator();
    List constraintLocations = translator.convertConstraints(spec);
    // Get access to the NetworkTraversalService List pathNodes =
    traversalService.findPath(constraintLocations);
    Itinerary result = translator.convert(pathNodes);
    return result;
}
```

<Parallel>
<template #en>

Not bad. The BOUNDED CONTEXTS served to keep each of the models relatively clean, let the teams work largely independently, and if initial assumptions had been correct, would probably have served well. (We'll return to that later in this chapter.)

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The interface between the two contexts is fairly small. The interface of the Routing Service insulates the rest of the Booking CONTEXT's design from events in the route-finding world. The interface is easy to test because it is made up of SIDE-EFFECT-FREE FUNCTIONS. One of the secrets to comfortable coexistence with other CONTEXTS is to have effective sets of tests for the interfaces. "Trust, but verify," said President Reagan when negotiating arms reductions. 1

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

It should be easy to devise a set of automated tests that would feed Route Specifications into the Routing Service and check the returned Itinerary.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Model contexts always exist, but without conscious attention they may overlap and fluctuate. By explicitly defining BOUNDED CONTEXTS and a CONTEXT MAP, your team can begin to direct the process of unifying models and connecting distinct ones.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="context-map-s3" en="Testing at the CONTEXT Boundaries" vi="Testing at the CONTEXT Boundaries" />

<Parallel>
<template #en>

Contact points with other BOUNDED CONTEXTS are particularly important to test. Tests help compensate for the subtleties of translation and the lower level of communication that typically exist at boundaries. They can act as a valuable early warning system, especially reassuring in cases where you depend on the details of a model you don't control.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading anchor="context-map-s4" en="Organizing and Documenting CONTEXT MAPS" vi="Organizing and Documenting CONTEXT MAPS" />

<Parallel>
<template #en>

There are only two important points here:

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. The BOUNDED CONTEXTS should have names so that you can talk about them. Those names should enter the UBIQUITOUS LANGUAGE of the team.
2. Everyone has to know where the boundaries lie, and be able to recognize the CONTEXT of any piece of code or any situation.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

1. Reagan translated an old Russian saying that summed up the heart of the matter for both sides-another metaphor for bridging contexts.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The second requirement could be met in many ways depending on the culture of the team. Once the BOUNDED CONTEXTS have been defined, it comes naturally to segregate the code of different CONTEXTS into different MODULES, which leaves the question of how to keep track of which MODULE belongs in which CONTEXT. A naming convention might be used to indicate this, or any other mechanism that is easy and avoids confusion.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Equally important is communicating the conceptual boundaries in such a way that everyone on the team understands them the same way. For this communication purpose, I like informal diagrams like the ones in the example. More rigorous diagrams or textual lists could be made, showing all packages in each CONTEXT, along with the points of contact and the mechanisms responsible for connecting and translating. Some teams will be more comfortable with this approach, while others will get by fine based on spoken agreement and lots of discussion.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

In any case, working the CONTEXT MAP into discussions is essential if the names are to enter the UBIQUITOUS LANGUAGE. Don't say, "George's team's stuff is changing, so we're going to have to change our stuff that talks to it." Say instead, "The Transport Network model is changing, so we're going to have to change the translator for the Booking context."

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

