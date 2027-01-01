---
title: "RESPONSIBILITY LAYERS"
description: "Các lớp trách nhiệm"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ẩn dụ hệ thống</span><span class=\"nav-en\">SYSTEM METAPHOR</span></span>"
  link: "/ch16/system-metaphor"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Knowledge Level — cấp tri thức</span><span class=\"nav-en\">KNOWLEDGE LEVEL</span></span>"
  link: "/ch16/knowledge-level"
---

<BiHeading anchor="responsibility-layers" en="RESPONSIBILITY LAYERS" vi="Các lớp trách nhiệm" />

<Parallel>
<template #en>

Throughout this book, individual objects have been assigned narrow sets of related responsibilities. Responsibility-driven design also applies to larger scales.

</template>
<template #vi>

Xuyên suốt cuốn sách này, các object riêng lẻ được giao những tập trách nhiệm hẹp và liên quan đến nhau. Thiết kế hướng trách nhiệm cũng áp dụng ở các quy mô lớn hơn.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch16/misc-087.png" alt="illustration" />

<Parallel>
<template #en>

When each individual object has handcrafted responsibilities, there are no guidelines, no uniformity, and no ability to handle large swaths of the domain together. To give coherence to a large model, it is useful to impose some structure on the assignment of those responsibilities.

</template>
<template #vi>

Khi mỗi object riêng lẻ có các trách nhiệm được tạo thủ công, không có hướng dẫn, không có sự đồng nhất, và không có khả năng xử lý những mảng lớn của miền bài toán cùng nhau. Để mang lại sự gắn kết cho một model lớn, sẽ hữu ích khi áp đặt một cấu trúc nào đó lên việc phân công các trách nhiệm đó.

</template>
</Parallel>

<Parallel>
<template #en>

When you gain a deep understanding of a domain, broad patterns start to become visible. Some domains have a natural stratification. Certain concepts and activities take place against a background of other elements that change independently and at a different rate for different reasons. How can we take advantage of this natural structure, make it more visible and useful? This stratification suggests layering, one of the most successful architectural design patterns (Buschmann et al. 1996, among others).

</template>
<template #vi>

Khi bạn hiểu sâu về một miền bài toán, các mẫu rộng lớn bắt đầu trở nên rõ ràng. Một số miền có sự phân tầng tự nhiên. Một số khái niệm và hoạt động diễn ra trên nền của các phần tử khác thay đổi độc lập và ở tốc độ khác nhau vì lý do khác nhau. Làm thế nào chúng ta có thể tận dụng cấu trúc tự nhiên này, làm cho nó dễ nhìn thấy và hữu ích hơn? Sự phân tầng này gợi ý việc xây dựng lớp — một trong những mẫu thiết kế kiến trúc thành công nhất (Buschmann và cộng sự 1996, trong số nhiều nguồn khác).

</template>
</Parallel>

<Parallel>
<template #en>

Layers are partitions of a system in which the members of each partition are aware of and are able to use the services of the layers "below," but unaware of and independent of the layers "above." When the dependencies of MODULES are drawn, they are often laid out so that a MODULE with dependents appears below its dependents. In this way, layers sometimes sort themselves out so that none of the objects in the lower levels is conceptually dependent on those in higher layers.

</template>
<template #vi>

Các lớp là các phân vùng của hệ thống trong đó các thành viên của mỗi phân vùng nhận biết và có thể sử dụng các dịch vụ của các lớp "bên dưới", nhưng không biết và độc lập với các lớp "bên trên". Khi các phụ thuộc của MODULE được vẽ ra, chúng thường được bố trí sao cho MODULE có các thành phần phụ thuộc xuất hiện bên dưới các thành phần phụ thuộc của nó. Theo cách này, các lớp đôi khi tự sắp xếp sao cho không có object nào ở các cấp thấp hơn phụ thuộc khái niệm vào những object ở các lớp cao hơn.

</template>
</Parallel>

<Parallel>
<template #en>

But this ad hoc layering, while it can make tracing dependencies easier-and sometimes makes some intuitive sense-doesn't give much insight into the model or guide modeling decisions. We need something more intentional.

</template>
<template #vi>

Nhưng sự phân lớp tùy tiện này, dù có thể giúp dễ truy tìm các phụ thuộc — và đôi khi có ý nghĩa trực quan nào đó — lại không mang lại nhiều hiểu biết sâu sắc về model hay hướng dẫn các quyết định modeling. Chúng ta cần thứ gì đó có chủ đích hơn.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch16/misc-088.png" alt="illustration" />

<Parallel>
<template #en>

In a model with a natural stratification, conceptual layers can be defined around major responsibilities, uniting the two powerful principles of layering and responsibility-driven design.

</template>
<template #vi>

Trong một model có sự phân tầng tự nhiên, các lớp khái niệm có thể được định nghĩa xung quanh các trách nhiệm lớn, kết hợp hai nguyên tắc mạnh mẽ là phân lớp và thiết kế hướng trách nhiệm.

</template>
</Parallel>

<Parallel>
<template #en>

These responsibilities must be considerably broader than those typically assigned to individual objects, as examples will illustrate shortly. As individual MODULES and AGGREGATES are designed, they are factored to keep them within the bounds of one of these major responsibilities. This named grouping of responsibilities by itself could enhance the comprehensibility of a modularized system, since the responsibilities of MODULES could be more readily interpreted. But combining high-level responsibilities with layering gives us an organizing principle for a system.

</template>
<template #vi>

Những trách nhiệm này phải rộng hơn đáng kể so với những trách nhiệm thường được giao cho các object riêng lẻ, như các ví dụ sẽ minh họa ngay sau đây. Khi các MODULE và AGGREGATE riêng lẻ được thiết kế, chúng được cấu trúc để giữ trong phạm vi một trong những trách nhiệm lớn này. Nhóm trách nhiệm theo tên này tự nó có thể nâng cao khả năng hiểu của một hệ thống đã được module hóa, vì các trách nhiệm của MODULE có thể được diễn giải dễ dàng hơn. Nhưng kết hợp các trách nhiệm cấp cao với phân lớp cho chúng ta một nguyên tắc tổ chức cho một hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

**Therefore:**

</template>
<template #vi>

**Do đó:**

</template>
</Parallel>

<Parallel>
<template #en>

Look at the conceptual dependencies in your model and the varying rates and sources of change of different parts of your domain. If you identify natural strata in the domain, cast them as broad abstract responsibilities. These responsibilities should tell a story of the high-level purpose and design of your system. Refactor the model so that the responsibilities of each domain object, AGGREGATE, and MODULE fit neatly within the responsibility of one layer.

</template>
<template #vi>

Hãy xem xét các phụ thuộc khái niệm trong model của bạn và tốc độ thay đổi khác nhau cùng nguồn gốc thay đổi khác nhau của các phần khác nhau trong miền bài toán. Nếu bạn xác định được các tầng tự nhiên trong miền, hãy đúc chúng thành các trách nhiệm trừu tượng rộng lớn. Những trách nhiệm này nên kể câu chuyện về mục đích và thiết kế cấp cao của hệ thống. Tái cấu trúc model để trách nhiệm của từng object miền, AGGREGATE và MODULE nằm gọn trong trách nhiệm của một lớp.

</template>
</Parallel>

<Parallel>
<template #en>

This is a pretty abstract description, but it will become clear with a few examples. The satellite communications simulator whose The layering pattern that serves best for RESPONSIBILITY LAYERS is the variant called RELAXED LAYERED SYSTEM (Buschmann et al. 1996, p. 45), which allows components of a layer to access any lower layer, not just the one immediately below.

</template>
<template #vi>

Đây là một mô tả khá trừu tượng, nhưng sẽ trở nên rõ ràng qua một vài ví dụ. Mẫu phân lớp phục vụ tốt nhất cho CÁC LỚP TRÁCH NHIỆM là biến thể được gọi là HỆ THỐNG PHÂN LỚP LỎNG LẺO (Buschmann và cộng sự 1996, tr. 45), cho phép các thành phần của một lớp truy cập bất kỳ lớp thấp hơn nào, không chỉ lớp ngay bên dưới.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.2">Figure 16.2</FigRef> Ad hoc layering: What are these packages about?

</template>
<template #vi>

Hình 16.2 — Phân lớp tùy tiện: Những package này nói về điều gì?

</template>
</Parallel>

<Parallel>
<template #en>

story opened this chapter layered its responsibility. I have seen RESPONSIBILITY LAYERS used to good effect in domains as various as manufacturing control and financial management.

</template>
<template #vi>

Câu chuyện mở đầu chương này đã phân lớp trách nhiệm của bộ mô phỏng vệ tinh. Tôi đã thấy CÁC LỚP TRÁCH NHIỆM được sử dụng hiệu quả trong các miền khác nhau như kiểm soát sản xuất và quản lý tài chính.

</template>
</Parallel>

<figure id="fig-16-2" data-figs="16.2">
  <img src="/figs/ch16/fig-16-2.png" alt="Fig. 16.2" />
  <figcaption><strong>Fig. 16.2</strong> Ad hoc layering: What are these packages about?<br><strong>Hình 16.2</strong> Phân lớp tùy tiện: Những package này nói về điều gì?</figcaption>
</figure>

<Parallel>
<template #en>

The following example explores RESPONSIBILITY LAYERS in detail to give a feel for the discovery of a large-scale structure of any sort, and the way it guides and constrains modeling and design.

</template>
<template #vi>

Ví dụ sau đây khám phá CÁC LỚP TRÁCH NHIỆM chi tiết để có cảm nhận về việc khám phá một cấu trúc quy mô lớn, và cách nó hướng dẫn và ràng buộc việc modeling và thiết kế.

</template>
</Parallel>

<BiHeading anchor="responsibility-layers-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="responsibility-layers-s2" en="In Depth: Layering a Shipping System" vi="Phân tích sâu: Phân lớp hệ thống vận chuyển hàng hóa" />

<Parallel>
<template #en>

Let's look at the implications of applying RESPONSIBILITY LAYERS to the cargo shipping application discussed in the examples of previous chapters.

</template>
<template #vi>

Hãy xem xét ý nghĩa của việc áp dụng CÁC LỚP TRÁCH NHIỆM cho ứng dụng vận chuyển hàng hóa đã được thảo luận trong các ví dụ của các chương trước.

</template>
</Parallel>

<Parallel>
<template #en>

As we rejoin the story, the team has made considerable progress creating a MODEL-DRIVEN DESIGN and distilling a CORE DOMAIN. But as the design fleshes out, they are having trouble coordinating how all the parts fit together. They are looking for a large-scale structure that can bring out the main themes of their system and keep everyone on the same page.

</template>
<template #vi>

Khi chúng ta tiếp tục câu chuyện, nhóm đã đạt được tiến bộ đáng kể trong việc tạo một THIẾT KẾ HƯỚNG MODEL và chưng cất một CORE DOMAIN. Nhưng khi thiết kế phát triển chi tiết hơn, họ gặp khó khăn trong việc phối hợp cách tất cả các phần khớp với nhau. Họ đang tìm kiếm một cấu trúc quy mô lớn có thể làm nổi bật các chủ đề chính của hệ thống và giữ cho mọi người cùng hiểu.

</template>
</Parallel>

<Parallel>
<template #en>

Here is a look at a representative part of the model.

</template>
<template #vi>

Đây là cái nhìn về một phần đại diện của model.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch16/misc-089.png" alt="illustration" />

<img class="fig-inline" src="/figs/ch16/misc-090.png" alt="illustration" />

<Parallel>
<template #en>

The team members have been steeped in the domain of shipping for months, and they have noticed some natural stratification of its concepts. It is quite reasonable to discuss transport schedules (the scheduled voyages of ships and trains) without referring to the cargoes aboard those transports. It is harder to talk about tracking a cargo without referring to the transport carrying it. The conceptual dependencies are pretty clear. The team can readily distinguish two layers: "Operations" and the substrate of those operations, which they dub "Capability."

</template>
<template #vi>

Các thành viên nhóm đã ngâm mình trong miền vận chuyển trong nhiều tháng, và họ nhận thấy một sự phân tầng tự nhiên của các khái niệm. Hoàn toàn hợp lý khi thảo luận về lịch trình vận chuyển (các chuyến đi theo lịch của tàu và tàu hỏa) mà không cần đề cập đến các hàng hóa trên các phương tiện vận chuyển đó. Khó hơn khi nói về việc theo dõi một lô hàng mà không đề cập đến phương tiện vận chuyển nó. Các phụ thuộc khái niệm khá rõ ràng. Nhóm có thể dễ dàng phân biệt hai lớp: "Vận hành" và nền tảng của các hoạt động đó, mà họ gọi là "Năng lực".

</template>
</Parallel>

<Parallel>
<template #en>

**"Operational" Responsibilities**

</template>
<template #vi>

**Trách nhiệm "Vận hành"**

</template>
</Parallel>

<Parallel>
<template #en>

Activities of the company, past, current, and planned, are collected into the Operations layer. The most obvious Operations object is Cargo, which is the focus of most of the day-to-day activity of the company. The Route Specification is an integral part of Cargo, indicating delivery requirements. The Itinerary is the operational delivery plan. Both of these objects are part of the Cargo's AGGREGATE, and their life cycles are tied to the time frame of an active delivery.

</template>
<template #vi>

Các hoạt động của công ty, quá khứ, hiện tại và được lên kế hoạch, được tập hợp vào lớp Vận hành. Object Vận hành rõ ràng nhất là Cargo (Hàng hóa), là trọng tâm của hầu hết hoạt động hàng ngày của công ty. Route Specification (Đặc tả tuyến đường) là bộ phận không thể thiếu của Cargo, biểu thị các yêu cầu giao hàng. Itinerary (Hành trình) là kế hoạch giao hàng vận hành. Cả hai object này đều là một phần của AGGREGATE của Cargo, và vòng đời của chúng gắn liền với khung thời gian của một lần giao hàng đang hoạt động.

</template>
</Parallel>

<Parallel>
<template #en>

**"Capability" Responsibilities**

</template>
<template #vi>

**Trách nhiệm "Năng lực"**

</template>
</Parallel>

<Parallel>
<template #en>

This layer reflects the resources the company draws upon in order to carry out operations. The Transit Leg is a classic example. The ships are scheduled to run and have a certain capacity to carry cargo, which may or may not be fully utilized.

</template>
<template #vi>

Lớp này phản ánh các nguồn lực mà công ty dựa vào để thực hiện các hoạt động. Transit Leg (Chặng vận chuyển) là một ví dụ điển hình. Các con tàu được lên lịch chạy và có năng lực vận chuyển hàng hóa nhất định, có thể hoặc không được sử dụng hết.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.4">Figure 16.4</FigRef> Using the model to route a cargo during booking

</template>
<template #vi>

Hình 16.4 — Sử dụng model để định tuyến hàng hóa trong quá trình đặt chỗ

</template>
</Parallel>

<Parallel>
<template #en>

True, if we were focused on operating a shipping fleet, Transit Leg would be in the Operations layer. But the users of this system aren't worried about that problem. (If the company were involved in both those activities and wanted the two coordinated, the development team might have to consider a different layering scheme, perhaps with two distinct layers, such as "Transport Operations" and "Cargo Operations.")

</template>
<template #vi>

Đúng là, nếu chúng ta tập trung vào việc khai thác một đội tàu, Transit Leg sẽ ở trong lớp Vận hành. Nhưng người dùng của hệ thống này không lo lắng về vấn đề đó. (Nếu công ty tham gia cả hai hoạt động và muốn hai hoạt động này được phối hợp, nhóm phát triển có thể phải xem xét một sơ đồ phân lớp khác, có lẽ với hai lớp riêng biệt, chẳng hạn như "Vận hành vận tải" và "Vận hành hàng hóa".)

</template>
</Parallel>

<Parallel>
<template #en>

A trickier decision is where to place Customer. In some businesses, customers tend to be transient: they're interesting while a package is being delivered and then mostly forgotten until next time. This quality would make customers only an operational concern for a parcel delivery service aimed at individual consumers. But our hypothetical shipping company tends to cultivate long-term relationships with customers, and most work comes from repeat business. Given these intentions of the business users, the Customer belongs in the potential layer. As you can see, this was not a technical decision. It was an attempt to capture and communicate knowledge of the domain.

</template>
<template #vi>

Một quyết định phức tạp hơn là nơi đặt Customer (Khách hàng). Trong một số doanh nghiệp, khách hàng có xu hướng ngắn hạn: họ có ý nghĩa trong khi gói hàng đang được giao và sau đó phần lớn bị quên đi cho đến lần sau. Đặc tính này sẽ làm cho khách hàng chỉ là một mối quan tâm vận hành cho một dịch vụ giao bưu kiện nhắm đến người tiêu dùng cá nhân. Nhưng công ty vận chuyển giả định của chúng ta có xu hướng nuôi dưỡng mối quan hệ dài hạn với khách hàng, và hầu hết công việc đến từ việc kinh doanh lặp lại. Với những ý định kinh doanh này của người dùng, Customer thuộc về lớp tiềm năng. Như bạn có thể thấy, đây không phải là quyết định kỹ thuật. Đó là nỗ lực để nắm bắt và truyền đạt kiến thức về miền bài toán.

</template>
</Parallel>

<Parallel>
<template #en>

Because the association between Cargo and Customer can be traversed in only one direction, the Cargo REPOSITORY will need a query that finds all Cargoes for a particular Customer. There were good reasons to design it that way anyway, but with the imposition of the large-scale structure, it is now a requirement.

</template>
<template #vi>

Vì quan hệ giữa Cargo và Customer chỉ có thể đi theo một chiều, REPOSITORY của Cargo sẽ cần một truy vấn tìm tất cả các Cargo của một Customer cụ thể. Đã có lý do chính đáng để thiết kế như vậy, nhưng với việc áp đặt cấu trúc quy mô lớn, nó giờ đây là một yêu cầu bắt buộc.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.5">Figure 16.5</FigRef>

</template>
<template #vi>

Hình 16.5

</template>
</Parallel>

<figure id="fig-16-5" data-figs="16.5">
  <img src="/figs/ch16/fig-16-5.png" alt="Fig. 16.5" />
  <figcaption><strong>Fig. 16.5</strong> <br><strong>Hình 16.5</strong> Một truy vấn thay thế quan hệ hai chiều vi phạm việc phân lớp.</figcaption>
</figure>

<Parallel>
<template #en>

A query replaces a bidirectional association that violates the layering.

</template>
<template #vi>

Một truy vấn thay thế quan hệ hai chiều vi phạm việc phân lớp.

</template>
</Parallel>

<figure id="fig-16-4" data-figs="16.4">
  <img src="/figs/ch16/fig-16-4.png" alt="Fig. 16.4" />
  <figcaption><strong>Fig. 16.4</strong> Using the model to route a cargo during booking<br><strong>Hình 16.4</strong> Sử dụng model để định tuyến hàng hóa trong quá trình đặt chỗ</figcaption>
</figure>

<Parallel>
<template #en>

While the distinction between Operations and Capability clarifies the picture, order continues to evolve. After a few weeks of experimentation, the team zeroes in on another distinction. For the most part, both initial layers focus on situations or plans as they are. But the Router (and many other elements excluded from this example) isn't part of current operational realities or plans. It helps make decisions about changing those plans. The team defines a new layer responsible for "Decision Support."

</template>
<template #vi>

Trong khi sự phân biệt giữa Vận hành và Năng lực làm sáng tỏ bức tranh, trật tự tiếp tục phát triển. Sau vài tuần thử nghiệm, nhóm nhắm đến một sự phân biệt khác. Phần lớn, cả hai lớp ban đầu đều tập trung vào các tình huống hoặc kế hoạch như chúng đang là. Nhưng Router (và nhiều phần tử khác bị loại khỏi ví dụ này) không phải là một phần của thực tế vận hành hay kế hoạch hiện tại. Nó giúp đưa ra quyết định về việc thay đổi các kế hoạch đó. Nhóm định nghĩa một lớp mới chịu trách nhiệm về "Hỗ trợ ra quyết định".

</template>
</Parallel>

<Parallel>
<template #en>

**"Decision Support" Responsibilities**

</template>
<template #vi>

**Trách nhiệm "Hỗ trợ ra quyết định"**

</template>
</Parallel>

<Parallel>
<template #en>

This layer of the software provides the user with tools for planning and decision making, and it could potentially automate some decisions (such as automatically rerouting Cargoes when a transport schedule changes).

</template>
<template #vi>

Lớp này của phần mềm cung cấp cho người dùng các công cụ lập kế hoạch và ra quyết định, và nó có thể tự động hóa một số quyết định (chẳng hạn như tự động định tuyến lại Cargo khi lịch trình vận chuyển thay đổi).

</template>
</Parallel>

<Parallel>
<template #en>

The Router is a SERVICE that helps a booking agent choose the best way to send a Cargo. This places the Router squarely in Decision Support.

</template>
<template #vi>

Router là SERVICE giúp đại lý đặt chỗ chọn cách tốt nhất để gửi Cargo. Điều này đặt Router vào đúng vị trí trong lớp Hỗ trợ ra quyết định.

</template>
</Parallel>

<Parallel>
<template #en>

The references within this model are all consistent with the three layers except for one discordant element: the "is preferred" attribute on Transport Leg. This attribute exists because the company prefers to use its own ships when it can, or the ships of certain other companies with which it has favorable contracts. The "is preferred" attribute is used to bias the Router toward these favored transports. This attribute has nothing to do with "Capability." It is a policy that directs decision making. To use the new RESPONSIBILITY LAYERS, the model will have to be refactored.

</template>
<template #vi>

Các tham chiếu trong model này đều nhất quán với ba lớp ngoại trừ một phần tử bất hòa: thuộc tính "is preferred" (được ưu tiên) trên Transport Leg. Thuộc tính này tồn tại vì công ty thích sử dụng tàu của mình khi có thể, hoặc tàu của một số công ty khác mà họ có hợp đồng thuận lợi. Thuộc tính "is preferred" được sử dụng để hướng Router về phía các phương tiện vận chuyển được ưu tiên này. Thuộc tính này không liên quan gì đến "Năng lực". Đó là một chính sách điều hướng việc ra quyết định. Để sử dụng CÁC LỚP TRÁCH NHIỆM mới, model sẽ phải được tái cấu trúc.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 16.6 A first-pass layered model

</template>
<template #vi>

Hình 16.6 — Phác thảo đầu tiên của model phân lớp

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.7">Figure 16.7</FigRef> Refactoring the model to conform to the new layering structure

</template>
<template #vi>

Hình 16.7 — Tái cấu trúc model để phù hợp với cấu trúc phân lớp mới

</template>
</Parallel>

<figure id="fig-16-7" data-figs="16.7">
  <img src="/figs/ch16/fig-16-7.png" alt="Fig. 16.7" />
  <figcaption><strong>Fig. 16.7</strong> Refactoring the model to conform to the new layering structure<br><strong>Hình 16.7</strong> Tái cấu trúc model để phù hợp với cấu trúc phân lớp mới</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="16.8">Figure 16.8</FigRef> The restructured and refactored model

</template>
<template #vi>

Hình 16.8 — Model được tái cấu trúc và tổ chức lại

</template>
</Parallel>

<Parallel>
<template #en>

This factoring makes the Route Bias Policy more explicit while making Transport Leg more focused on the fundamental concept of transportation capability. A large-scale structure based on a deep understanding of the domain will often push the model in directions that clarify its meaning.

</template>
<template #vi>

Việc cấu trúc hóa này làm cho Route Bias Policy (Chính sách ưu tiên tuyến đường) trở nên tường minh hơn trong khi làm cho Transport Leg tập trung hơn vào khái niệm cơ bản về năng lực vận chuyển. Một cấu trúc quy mô lớn dựa trên sự hiểu biết sâu sắc về miền thường sẽ đẩy model theo các hướng làm sáng tỏ ý nghĩa của nó.

</template>
</Parallel>

<Parallel>
<template #en>

This new model now smoothly fits into the large-scale structure.

</template>
<template #vi>

Model mới này giờ đây vừa khít vào cấu trúc quy mô lớn.

</template>
</Parallel>

<figure id="fig-16-8" data-figs="16.8">
  <img src="/figs/ch16/fig-16-8.png" alt="Fig. 16.8" />
  <figcaption><strong>Fig. 16.8</strong> The restructured and refactored model<br><strong>Hình 16.8</strong> Model được tái cấu trúc và tổ chức lại</figcaption>
</figure>

<Parallel>
<template #en>

A developer accustomed to the chosen layers can more readily discern the roles and dependencies of the parts. The value of the large-scale structure increases as the complexity grows.

</template>
<template #vi>

Một lập trình viên quen với các lớp đã chọn có thể nhận ra vai trò và phụ thuộc của các phần dễ dàng hơn. Giá trị của cấu trúc quy mô lớn tăng lên khi độ phức tạp tăng.

</template>
</Parallel>

<Parallel>
<template #en>

Note that although I'm illustrating this example with a modified UML diagram, the drawing is just a way of communicating the layering. UML doesn't include this notation, so this is additional information imposed for the sake of the reader. If code is the ultimate design document for your project, it would be helpful to have a tool for browsing classes by layer or at least for reporting them by layer.

</template>
<template #vi>

Lưu ý rằng mặc dù tôi minh họa ví dụ này bằng sơ đồ UML đã chỉnh sửa, bản vẽ chỉ là cách truyền đạt việc phân lớp. UML không bao gồm ký hiệu này, vì vậy đây là thông tin bổ sung được chồng lên vì lợi ích của người đọc. Nếu code là tài liệu thiết kế cuối cùng cho dự án của bạn, sẽ hữu ích khi có công cụ duyệt class theo lớp hoặc ít nhất là báo cáo chúng theo lớp.

</template>
</Parallel>

<Parallel>
<template #en>

**How Does This Structure Affect Ongoing Design?**

</template>
<template #vi>

**Cấu trúc này ảnh hưởng đến thiết kế tiếp theo như thế nào?**

</template>
</Parallel>

<Parallel>
<template #en>

Once a large-scale structure has been adopted, subsequent modeling and design decisions must take it into account. To illustrate, suppose that we must add a new feature to this already layered design. The domain experts have just told us that routing restrictions apply for certain categories of hazardous materials. Certain materials may not be allowed on some transports or in some ports. We have to make the Router obey these regulations.

</template>
<template #vi>

Một khi một cấu trúc quy mô lớn đã được áp dụng, các quyết định modeling và thiết kế tiếp theo phải tính đến nó. Để minh họa, giả sử chúng ta phải thêm một tính năng mới vào thiết kế đã phân lớp này. Các chuyên gia miền vừa thông báo rằng các hạn chế định tuyến áp dụng cho một số loại vật liệu nguy hiểm. Một số vật liệu có thể không được phép trên một số phương tiện vận chuyển hoặc tại một số cảng. Chúng ta phải làm cho Router tuân theo các quy định này.

</template>
</Parallel>

<Parallel>
<template #en>

There are many possible approaches. In the absence of a largescale structure, one appealing design would be to give the responsibility of incorporating these routing rules to the object that owns the Route Specification and the Hazardous Material (HazMat) codenamely the Cargo.

</template>
<template #vi>

Có nhiều cách tiếp cận khả thi. Trong trường hợp không có cấu trúc quy mô lớn, một thiết kế hấp dẫn sẽ là giao trách nhiệm kết hợp các quy tắc định tuyến này cho object sở hữu Route Specification và mã Hazardous Material (HazMat) — cụ thể là Cargo.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="16.9">Figure 16.9</FigRef> A possible design for routing hazardous cargo

</template>
<template #vi>

Hình 16.9 — Một thiết kế khả thi để định tuyến hàng hóa nguy hiểm

</template>
</Parallel>

<figure id="fig-16-9" data-figs="16.9">
  <img src="/figs/ch16/fig-16-9.png" alt="Fig. 16.9" />
  <figcaption><strong>Fig. 16.9</strong> A possible design for routing hazardous cargo<br><strong>Hình 16.9</strong> Một thiết kế khả thi để định tuyến hàng hóa nguy hiểm</figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="16.10">Figure 16.10</FigRef>

</template>
<template #vi>

Hình 16.10

</template>
</Parallel>

<figure id="fig-16-10" data-figs="16.10">
  <img src="/figs/ch16/fig-16-10.png" alt="Fig. 16.10" />
  <figcaption><strong>Fig. 16.10</strong> <br><strong>Hình 16.10</strong> Sơ đồ tương tác cho việc định tuyến hàng hóa nguy hiểm</figcaption>
</figure>

<Parallel>
<template #en>

The trouble is, this design doesn't fit the large-scale structure. The HazMat Route Policy Service is not the problem; it fits neatly into the responsibility of the Decision Support layer. The problem is the dependency of Cargo (an Operational object) on HazMat Route Policy Service (a Decision Support object). As long as the project is committed to these layers, this model cannot be allowed. It would confuse developers who expected the structure to be followed.

</template>
<template #vi>

Vấn đề là thiết kế này không phù hợp với cấu trúc quy mô lớn. HazMat Route Policy Service không phải là vấn đề; nó nằm gọn trong trách nhiệm của lớp Hỗ trợ ra quyết định. Vấn đề là sự phụ thuộc của Cargo (một object Vận hành) vào HazMat Route Policy Service (một object Hỗ trợ ra quyết định). Miễn là dự án cam kết với các lớp này, model này không thể được chấp nhận. Nó sẽ gây nhầm lẫn cho các lập trình viên mong đợi cấu trúc được tuân theo.

</template>
</Parallel>

<Parallel>
<template #en>

There are always many design possibilities, and we'll just have to choose another one-one that follows the rules of the large-scale structure. The HazMat Route Policy Service is all right, but we need to move the responsibility for using the policy. Let's try giving the Router the responsibility for collecting appropriate policies before searching for a route. This means changing the Router interface to include objects that policies might depend on. Here is a possible design.

</template>
<template #vi>

Luôn có nhiều khả năng thiết kế, và chúng ta chỉ cần chọn một cái khác — một cái tuân theo quy tắc của cấu trúc quy mô lớn. HazMat Route Policy Service là ổn, nhưng chúng ta cần chuyển trách nhiệm sử dụng chính sách. Hãy thử giao cho Router trách nhiệm thu thập các chính sách phù hợp trước khi tìm kiếm một tuyến đường. Điều này có nghĩa là thay đổi interface của Router để bao gồm các object mà các chính sách có thể phụ thuộc vào. Đây là một thiết kế khả thi.

</template>
</Parallel>

<Parallel>
<template #en>

A typical interaction is shown in <FigRef figs="16.12">Figure 16.12</FigRef> on the next page.

</template>
<template #vi>

Một tương tác điển hình được hiển thị trong Hình 16.12 ở trang tiếp theo.

</template>
</Parallel>

<figure id="fig-16-12" data-figs="16.12">
  <img src="/figs/ch16/fig-16-12.png" alt="Fig. 16.12" />
  <figcaption><strong>Fig. 16.12</strong> <br><strong>Hình 16.12</strong> Tương tác điển hình trong hệ thống phân lớp</figcaption>
</figure>

<img class="fig-inline" src="/figs/ch16/misc-091.png" alt="illustration" />

<Parallel>
<template #en>

Now, this isn't necessarily a better design than the other. They both have pros and cons. But if everyone on a project makes decisions in a consistent way, the design as a whole will be much more comprehensible, and that is worth some modest trade-offs on detailed design choices.

</template>
<template #vi>

Bây giờ, đây không nhất thiết là một thiết kế tốt hơn cái kia. Cả hai đều có ưu và nhược điểm. Nhưng nếu mọi người trong một dự án đưa ra quyết định theo cách nhất quán, thiết kế tổng thể sẽ dễ hiểu hơn nhiều, và điều đó đáng đổi lấy một số sự thỏa hiệp nhỏ trong các lựa chọn thiết kế chi tiết.

</template>
</Parallel>

<Parallel>
<template #en>

If the structure is forcing many awkward design choices, then in keeping with EVOLVING ORDER, it should be evaluated and perhaps modified or even discarded.

</template>
<template #vi>

Nếu cấu trúc đang buộc nhiều lựa chọn thiết kế bất tiện, thì phù hợp với TRẬT TỰ TIẾN HÓA, nó nên được đánh giá lại và có thể sửa đổi hoặc thậm chí loại bỏ.

</template>
</Parallel>

<BiHeading anchor="responsibility-layers-s3" en="Choosing Appropriate Layers" vi="Chọn các lớp phù hợp" />

<Parallel>
<template #en>

Finding good RESPONSIBILITY LAYERS, or any large-scale structure, is a matter of understanding the problem domain and experimenting. If you allow EVOLVING ORDER, the initial starting point is not critical, although a poor choice does add work. The structure may well evolve into something unrecognizable. So the guidelines suggested here should be applied when considering transformations of the structure as much as when choosing from scratch.

</template>
<template #vi>

Việc tìm được CÁC LỚP TRÁCH NHIỆM tốt, hay bất kỳ cấu trúc quy mô lớn nào, là vấn đề hiểu miền bài toán và thử nghiệm. Nếu bạn cho phép TRẬT TỰ TIẾN HÓA, điểm xuất phát ban đầu không quan trọng, mặc dù một lựa chọn kém sẽ thêm công việc. Cấu trúc có thể phát triển thành thứ gì đó không thể nhận ra. Vì vậy, các hướng dẫn được đề xuất ở đây nên được áp dụng khi xem xét các phép biến đổi của cấu trúc cũng như khi chọn từ đầu.

</template>
</Parallel>

<Parallel>
<template #en>

As layers get switched out, merged, split, and redefined, here are some useful characteristics to look for and preserve.

</template>
<template #vi>

Khi các lớp được chuyển ra, hợp nhất, tách ra và định nghĩa lại, đây là một số đặc điểm hữu ích cần tìm kiếm và bảo tồn.

</template>
</Parallel>

<Parallel>
<template #en>

- Storytelling. The layers should communicate the basic realities or priorities of the domain. Choosing a large-scale structure is less a technical decision than a business modeling decision. The layers should bring out the priorities of the business.
- Conceptual dependency. The concepts in the "upper" layers should have meaning against the backdrop of the "lower" layers, while the lower-layer concepts should be meaningful standing alone.
- CONCEPTUAL CONTOURS. If the objects of different layers should have different rates of change or different sources of change, the layer accommodates the shearing between them.

</template>
<template #vi>

- Kể chuyện. Các lớp nên truyền đạt những thực tế hay ưu tiên cơ bản của miền bài toán. Chọn một cấu trúc quy mô lớn ít là quyết định kỹ thuật hơn là quyết định modeling kinh doanh. Các lớp nên làm nổi bật các ưu tiên của doanh nghiệp.
- Phụ thuộc khái niệm. Các khái niệm ở các lớp "trên" nên có ý nghĩa trên nền của các lớp "dưới", trong khi các khái niệm lớp dưới nên có ý nghĩa khi đứng độc lập.
- ĐƯỜNG NÉT KHÁI NIỆM. Nếu các object của các lớp khác nhau nên có tốc độ thay đổi khác nhau hoặc nguồn gốc thay đổi khác nhau, lớp tạo điều kiện cho sự trượt giữa chúng.

</template>
</Parallel>

<Parallel>
<template #en>

It isn't always necessary to start from scratch in defining layers for each new model. Certain layers show up in whole families of related domains.

</template>
<template #vi>

Không phải lúc nào cũng cần bắt đầu từ đầu trong việc định nghĩa các lớp cho mỗi model mới. Một số lớp xuất hiện trong toàn bộ các nhóm miền liên quan.

</template>
</Parallel>

<Parallel>
<template #en>

For example, in businesses based on exploiting large fixed capital assets, such as factories or cargo ships, logistical software can often be organized into a "Potential" layer (another name for the "Capability" layer in the example) and an "Operations" layer.

</template>
<template #vi>

Ví dụ, trong các doanh nghiệp dựa trên khai thác các tài sản cố định lớn, như nhà máy hay tàu vận tải hàng hóa, phần mềm logistics thường có thể được tổ chức thành lớp "Tiềm năng" (một tên khác cho lớp "Năng lực" trong ví dụ) và lớp "Vận hành".

</template>
</Parallel>

<Parallel>
<template #en>

- Potential. What can be done? Never mind what we are planning to do. What could we do? The resources of the organization, including its people, and the way those resources are organized are the core of the Potential layer. Contracts with vendors also define potentials. This layer could be recognized in almost any business domain, but it is a prominent part of the story in those businesses, such as transportation and manufacturing, that have relatively large fixed capital investments that enable the business. Potential includes transient assets as well, but a business driven primarily by transient assets might choose layers that emphasize this, as discussed later. (This layer was called "Capability" in the example.)
- Operation. What is being done? What have we managed to make of those potentials? Like the Potential layer, this layer should reflect the reality of the situation, rather than what we want it to

</template>
<template #vi>

- Tiềm năng. Chúng ta có thể làm gì? Không kể việc chúng ta đang lên kế hoạch làm gì. Chúng ta có thể làm gì? Các nguồn lực của tổ chức, bao gồm con người của tổ chức, và cách các nguồn lực đó được tổ chức, là trọng tâm của lớp Tiềm năng. Các hợp đồng với nhà cung cấp cũng xác định tiềm năng. Lớp này có thể được nhận ra trong hầu hết mọi miền kinh doanh, nhưng nó là một phần nổi bật của câu chuyện trong những doanh nghiệp như vận tải và sản xuất — những doanh nghiệp có đầu tư vốn cố định tương đối lớn tạo điều kiện cho hoạt động kinh doanh. Tiềm năng bao gồm cả các tài sản tạm thời, nhưng một doanh nghiệp chủ yếu được thúc đẩy bởi các tài sản tạm thời có thể chọn các lớp nhấn mạnh điều này, như được thảo luận sau. (Lớp này được gọi là "Năng lực" trong ví dụ.)
- Vận hành. Chúng ta đang làm gì? Chúng ta đã làm gì với những tiềm năng đó? Giống như lớp Tiềm năng, lớp này nên phản ánh thực tế của tình huống, chứ không phải những gì chúng ta muốn nó

</template>
</Parallel>

<Parallel>
<template #en>

be. In this layer we are trying to see our own efforts and activities: What we are selling, rather than what enables us to sell. It is very typical of Operational objects to reference or even be composed of Potential objects, but a Potential object shouldn't reference the Operations layer.

</template>
<template #vi>

trở thành. Trong lớp này, chúng ta đang cố gắng thấy nỗ lực và hoạt động của chính mình: Cái chúng ta đang bán, chứ không phải cái cho phép chúng ta bán. Rất điển hình là các object Vận hành tham chiếu hoặc thậm chí được cấu thành từ các object Tiềm năng, nhưng một object Tiềm năng không nên tham chiếu lớp Vận hành.

</template>
</Parallel>

<Parallel>
<template #en>

In many, perhaps most, existing systems in domains of this kind, these two layers cover everything (although there could be some entirely different and more revealing breakdown). They track the current situation and active operational plans and issue reports or documents about it. But tracking is not always enough. When projects seek to guide or assist users, or to automate decision making, there is an additional set of responsibilities that can be organized into another layer, above Operations.

</template>
<template #vi>

Trong nhiều, có lẽ là hầu hết, các hệ thống hiện có trong các miền thuộc loại này, hai lớp này bao gồm tất cả mọi thứ (mặc dù có thể có sự phân tách hoàn toàn khác và tiết lộ nhiều hơn). Chúng theo dõi tình huống hiện tại và các kế hoạch vận hành đang hoạt động và phát hành các báo cáo hay tài liệu về nó. Nhưng việc theo dõi không phải lúc nào cũng đủ. Khi các dự án tìm cách hướng dẫn hoặc hỗ trợ người dùng, hoặc tự động hóa việc ra quyết định, có một tập hợp trách nhiệm bổ sung có thể được tổ chức thành một lớp khác, trên lớp Vận hành.

</template>
</Parallel>

<Parallel>
<template #en>

- Decision Support. What action should be taken or what policy should be set? This layer is for analysis and decision making. It bases its analysis on information from lower layers, such as Potential or Operations. Decision Support software may use historical information to actively seek opportunities for current and future operations.

</template>
<template #vi>

- Hỗ trợ ra quyết định. Hành động nào nên được thực hiện hay chính sách nào nên được đặt ra? Lớp này dành cho phân tích và ra quyết định. Nó dựa phân tích của mình trên thông tin từ các lớp thấp hơn, như Tiềm năng hoặc Vận hành. Phần mềm Hỗ trợ ra quyết định có thể sử dụng thông tin lịch sử để chủ động tìm kiếm cơ hội cho các hoạt động hiện tại và tương lai.

</template>
</Parallel>

<Parallel>
<template #en>

Decision Support systems have conceptual dependencies on other layers such as Operations or Potential because decisions aren't made in a vacuum. A lot of projects implement Decision Support using data warehouse technology. The layer becomes a distinct BOUNDED CONTEXT, with a CUSTOMER/SUPPLIER relationship with the Operations software. In other projects, it is more deeply integrated, as in the preceding extended example. And one of the intrinsic advantages of layers is that the lower layers can exist without the higher ones. This can facilitate phased introductions or higher-level enhancements built on top of older operational systems.

</template>
<template #vi>

Các hệ thống Hỗ trợ ra quyết định có các phụ thuộc khái niệm vào các lớp khác như Vận hành hoặc Tiềm năng vì các quyết định không được đưa ra trong chân không. Nhiều dự án triển khai Hỗ trợ ra quyết định bằng công nghệ kho dữ liệu. Lớp trở thành một BOUNDED CONTEXT riêng biệt, với quan hệ KHÁCH HÀNG/NHÀ CUNG CẤP với phần mềm Vận hành. Trong các dự án khác, nó được tích hợp sâu hơn, như trong ví dụ mở rộng ở trên. Và một trong những lợi thế cố hữu của các lớp là các lớp dưới có thể tồn tại mà không cần các lớp trên. Điều này có thể tạo điều kiện cho việc giới thiệu theo từng giai đoạn hoặc các cải tiến cấp cao hơn được xây dựng trên các hệ thống vận hành cũ hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Another case is software that enforces elaborate business rules or legal requirements, which can constitute a RESPONSIBILITY LAYER.

</template>
<template #vi>

Một trường hợp khác là phần mềm thực thi các quy tắc kinh doanh phức tạp hoặc các yêu cầu pháp lý, có thể tạo thành một LỚP TRÁCH NHIỆM.

</template>
</Parallel>

<Parallel>
<template #en>

- Policy. What are the rules and goals? Rules and goals are mostly passive, but constrain the behavior in other layers. Designing these interactions can be subtle. Sometimes a Policy is passed in as an argument to a lower level method. Sometimes the STRATEGY pattern is applied. Policy works well in conjunction with a

</template>
<template #vi>

- Chính sách. Các quy tắc và mục tiêu là gì? Các quy tắc và mục tiêu hầu hết là thụ động, nhưng ràng buộc hành vi trong các lớp khác. Thiết kế các tương tác này có thể tinh tế. Đôi khi một Chính sách được truyền vào như một tham số cho một phương thức cấp thấp hơn. Đôi khi mẫu CHIẾN LƯỢC được áp dụng. Chính sách hoạt động tốt kết hợp với

</template>
</Parallel>

<Parallel>
<template #en>

Decision Support layer, which provides the means to seek the goals set by Policy, constrained by the rules set by Policy.

</template>
<template #vi>

lớp Hỗ trợ ra quyết định, cung cấp phương tiện để theo đuổi các mục tiêu được đặt ra bởi Chính sách, bị ràng buộc bởi các quy tắc được đặt ra bởi Chính sách.

</template>
</Parallel>

<Parallel>
<template #en>

Policy layers can be written in the same language as the other layers, but they are sometimes implemented using rules engines. This doesn't necessarily place them in a separate BOUNDED CONTEXT. In fact, the difficulty of coordinating such different implementation technologies can be eased by fastidiously using the same model across both. When rules are written based on a different model than the objects they apply to, either the complexity goes way up or the objects get dumbed down to keep things manageable.

</template>
<template #vi>

Các lớp Chính sách có thể được viết bằng cùng ngôn ngữ với các lớp khác, nhưng đôi khi chúng được triển khai bằng các bộ máy quy tắc. Điều này không nhất thiết đặt chúng vào một BOUNDED CONTEXT riêng biệt. Thực ra, khó khăn trong việc phối hợp các công nghệ triển khai rất khác nhau như vậy có thể được giảm bớt bằng cách cẩn thận sử dụng cùng một model trên cả hai. Khi các quy tắc được viết dựa trên một model khác với các object mà chúng áp dụng, hoặc là độ phức tạp tăng vọt hoặc là các object bị đơn giản hóa để mọi thứ dễ quản lý.

</template>
</Parallel>

<Parallel>
<template #en>

| Analytical mechanisms                                       | Very little state, so little change   | Management analysis Optimize utilization Reduce cycle time ...                   |
|-------------------------------------------------------------|---------------------------------------|----------------------------------------------------------------------------------|
| Strategies Constraints (based on business goals or laws)    | Slow state change                     | Priority of products Recipes for parts ...                                       |
| State reflecting business reality (of activities and plans) | Rapid state change                    | Inventory Status of unfinished parts ...                                         |
| State reflecting business reality (of resources)            | Moderate rate of state change         | Process capability of equipment Equipment availability Transport through factory |

</template>
<template #vi>

| Cơ chế phân tích | Rất ít trạng thái, ít thay đổi | Phân tích quản lý / Tối ưu hóa sử dụng / Giảm thời gian chu kỳ ... |
|---|---|---|
| Chiến lược / Ràng buộc (dựa trên mục tiêu kinh doanh hoặc luật pháp) | Thay đổi trạng thái chậm | Ưu tiên sản phẩm / Công thức cho các bộ phận ... |
| Trạng thái phản ánh thực tế kinh doanh (về hoạt động và kế hoạch) | Thay đổi trạng thái nhanh | Tồn kho / Trạng thái của các bộ phận chưa hoàn thành ... |
| Trạng thái phản ánh thực tế kinh doanh (về tài nguyên) | Tốc độ thay đổi trạng thái vừa phải | Năng lực quy trình của thiết bị / Tình trạng sẵn có của thiết bị / Vận chuyển qua nhà máy |

</template>
</Parallel>

<Parallel>
<template #en>

...

</template>
<template #vi>

...

</template>
</Parallel>

<Parallel>
<template #en>

Many businesses do not base their capability on plant and equipment. In financial services or insurance, to name two, the potential is to a large extent determined by current operations. An insurance company's ability to take on a new risk by underwriting a new policy agreement is based on the diversification of its current business. The Potential layer would probably merge into Operations, and a different layering would evolve.

</template>
<template #vi>

Nhiều doanh nghiệp không đặt cơ sở năng lực của họ vào nhà máy và thiết bị. Trong dịch vụ tài chính hay bảo hiểm, chẳng hạn, tiềm năng ở một mức độ lớn được xác định bởi hoạt động hiện tại. Khả năng của một công ty bảo hiểm trong việc tiếp nhận một rủi ro mới bằng cách ký kết một hợp đồng bảo hiểm mới dựa trên sự đa dạng hóa của hoạt động kinh doanh hiện tại. Lớp Tiềm năng có lẽ sẽ hợp nhất vào lớp Vận hành, và một sự phân lớp khác sẽ phát triển.

</template>
</Parallel>

<Parallel>
<template #en>

One area that often comes to the fore in these situations is commitments made to customers.

</template>
<template #vi>

Một lĩnh vực thường nổi bật trong những tình huống này là các cam kết được thực hiện với khách hàng.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 16.13 Conceptual dependencies and shearing points in a factory automation system

</template>
<template #vi>

Hình 16.13 — Phụ thuộc khái niệm và các điểm trượt trong hệ thống tự động hóa nhà máy

</template>
</Parallel>

<Parallel>
<template #en>

- Commitment. What have we promised? This layer has the nature of Policy, in that it states goals that direct future operations, but it has the nature of Operations in that commitments emerge and change as a part of ongoing business activity.

</template>
<template #vi>

- Cam kết. Chúng ta đã hứa gì? Lớp này có bản chất của Chính sách, ở chỗ nó nêu ra các mục tiêu hướng dẫn các hoạt động trong tương lai, nhưng nó cũng có bản chất của Vận hành ở chỗ các cam kết xuất hiện và thay đổi như một phần của hoạt động kinh doanh đang diễn ra.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 16.14 Conceptual dependencies and shearing points in an investment banking system

</template>
<template #vi>

Hình 16.14 — Phụ thuộc khái niệm và các điểm trượt trong

</template>
</Parallel>

<Parallel>
<template #en>

| Analytical mechanisms                                        | Very little state, so little change   | Risk analysis Portfolio analysis Negotiation tools ...              |
|--------------------------------------------------------------|---------------------------------------|---------------------------------------------------------------------|
| Strategies Constraints (based on business goals or laws)     | Slow state change                     | Reserve limits Asset allocation goals ...                           |
| State reflecting business deals and contracts with customers | Moderate rate of state change         | Customer agreements Syndication agreements ...                      |
| State reflecting business reality (of activities and plans)  | Rapid state change                    | Status of outstanding loans Accruals Payments and distributions ... |

</template>
<template #vi>

| Cơ chế phân tích | Rất ít trạng thái, ít thay đổi | Phân tích rủi ro / Phân tích danh mục / Công cụ đàm phán ... |
|---|---|---|
| Chiến lược / Ràng buộc (dựa trên mục tiêu kinh doanh hoặc luật pháp) | Thay đổi trạng thái chậm | Giới hạn dự trữ / Mục tiêu phân bổ tài sản ... |
| Trạng thái phản ánh các giao dịch kinh doanh và hợp đồng với khách hàng | Tốc độ thay đổi trạng thái vừa phải | Thỏa thuận với khách hàng / Thỏa thuận hợp vốn ... |
| Trạng thái phản ánh thực tế kinh doanh (về hoạt động và kế hoạch) | Thay đổi trạng thái nhanh | Trạng thái của các khoản vay chưa thanh toán / Tích lũy / Thanh toán và phân phối ... |

</template>
</Parallel>

<Parallel>
<template #en>

The Potential and Commitment layers are not mutually exclusive. A domain in which both are prominent, say a transportation company with a lot of custom shipping services, might use both. Other layers more specific to those domains might be useful too. Change things. Experiment. But it is best to keep the layering system simple; going beyond four or possibly five becomes unwieldy. Having too many layers isn't as effective at telling the story, and the problems of complexity the large-scale structure was meant to solve will come back in a new form. The large-scale structure must be ferociously distilled.

</template>
<template #vi>

Lớp Tiềm năng và Cam kết không loại trừ lẫn nhau. Một miền trong đó cả hai đều nổi bật, chẳng hạn một công ty vận tải với nhiều dịch vụ vận chuyển tùy chỉnh, có thể sử dụng cả hai. Các lớp cụ thể hơn cho những miền đó cũng có thể hữu ích. Hãy thay đổi. Hãy thử nghiệm. Nhưng tốt nhất là giữ hệ thống phân lớp đơn giản; vượt quá bốn hoặc có thể năm lớp sẽ trở nên khó quản lý. Có quá nhiều lớp không hiệu quả trong việc kể câu chuyện, và những vấn đề về độ phức tạp mà cấu trúc quy mô lớn được cho là giải quyết sẽ quay trở lại dưới dạng mới. Cấu trúc quy mô lớn phải được chưng cất mạnh mẽ.

</template>
</Parallel>

<Parallel>
<template #en>

Although these five layers are applicable to a range of enterprise systems, they do not capture the salient responsibilities of all domains. In other cases, it would be counterproductive to try to force the design into this shape, but there may be a natural set of RESPONSIBILITY LAYERS that do work. For a domain completely unrelated to those we've discussed, these layers might have to be completely original. Ultimately, you have to use your intuition, start somewhere, and let the ORDER EVOLVE.

</template>
<template #vi>

Mặc dù năm lớp này áp dụng được cho nhiều hệ thống doanh nghiệp, chúng không nắm bắt được các trách nhiệm nổi bật của tất cả các miền. Trong các trường hợp khác, sẽ phản tác dụng khi cố ép thiết kế vào hình dạng này, nhưng có thể có một tập hợp CÁC LỚP TRÁCH NHIỆM tự nhiên hoạt động tốt. Đối với một miền hoàn toàn không liên quan đến những cái chúng ta đã thảo luận, những lớp này có thể phải hoàn toàn nguyên bản. Cuối cùng, bạn phải dùng trực giác, bắt đầu từ đâu đó, và để TRẬT TỰ PHÁT TRIỂN.

</template>
</Parallel>

