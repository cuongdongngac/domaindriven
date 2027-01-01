---
title: "Chapter 16: Large-Scale Structure"
description: "Chương 16: Cấu trúc quy mô lớn"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chọn mục tiêu tái cấu trúc</span><span class=\"nav-en\">Choosing Refactoring Targets</span></span>"
  link: "/ch15/choosing-refactoring-targets"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trật tự tiến hóa</span><span class=\"nav-en\">EVOLVING ORDER</span></span>"
  link: "/ch16/evolving-order"
---

<BiHeading :level="1" anchor="ch16-title" en="Chapter 16: Large-Scale Structure" vi="Chương 16: Cấu trúc quy mô lớn" />

<Parallel>
<template #en>

Thousands of people worked independently to create the AIDS Quilt.

</template>
<template #vi>

Hàng nghìn người đã làm việc độc lập để tạo ra tấm Chăn Tưởng Niệm AIDS.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch16/misc-085.png" alt="illustration" />

<Parallel>
<template #en>

Asmall Silicon Valley design firm had been contracted to create a simulator for a satellite communications system. Work was progressing well. A MODEL-DRIVEN DESIGN was developing that could express and simulate a wide range of network conditions and failures.

</template>
<template #vi>

Một công ty thiết kế nhỏ ở Silicon Valley được thuê để xây dựng bộ mô phỏng cho hệ thống thông tin liên lạc vệ tinh. Công việc đang tiến triển tốt. Một THIẾT KẾ HƯỚNG MODEL đang hình thành — có thể biểu diễn và mô phỏng đủ loại điều kiện và sự cố mạng.

</template>
</Parallel>

<Parallel>
<template #en>

But the lead developers on the project were uneasy. The problem was inherently complex. Driven by the need to clarify the intricate relationships in the model, they had decomposed the design into coherent MODULES of manageable size. Now there were a lot of MODULES. Which package should a developer look in to find a particular aspect of functionality? Where should a new class be placed? What did some of these little packages really mean? How did they all fit together? And there was still more to build.

</template>
<template #vi>

Nhưng các nhà phát triển chủ chốt của dự án cảm thấy bất an. Bản chất vấn đề rất phức tạp. Để làm rõ những quan hệ rối rắm trong model, họ đã phân rã thiết kế thành các MODULE gắn kết có quy mô vừa quản lý được. Giờ có rất nhiều MODULE. Một lập trình viên nên tìm ở package nào để thấy một khía cạnh chức năng nhất định? Class mới nên đặt vào đâu? Một số package nhỏ này thực sự có ý nghĩa gì? Chúng khớp với nhau như thế nào? Và vẫn còn nhiều thứ cần xây dựng tiếp.

</template>
</Parallel>

<Parallel>
<template #en>

The developers communicated well with one another and could still figure out what to do from day to day, but the project leaders were not content to skirt the edge of comprehensibility. They wanted some way of organizing the design so that it could be understood and manipulated as it moved to the next level of complexity.

</template>
<template #vi>

Các lập trình viên giao tiếp tốt với nhau và vẫn có thể xác định việc cần làm từng ngày, nhưng các trưởng dự án không bằng lòng với việc cứ lảng vảng ở rìa của khả năng hiểu được. Họ muốn có cách nào đó tổ chức thiết kế để có thể hiểu và thao tác được khi tiến lên mức độ phức tạp tiếp theo.

</template>
</Parallel>

<Parallel>
<template #en>

They brainstormed. There were a lot of possibilities. Alternative packaging schemes were proposed. Maybe some document could give an overview of the system, or some new views of the class diagram in the modeling tool could guide a developer to the right MODULE. But the project leaders weren't satisfied with these gimmicks.

</template>
<template #vi>

Họ động não. Có rất nhiều khả năng. Nhiều phương án đóng gói khác nhau được đề xuất. Có lẽ một tài liệu nào đó có thể cho thấy tổng quan hệ thống, hoặc một số góc nhìn mới về sơ đồ class trong công cụ modeling có thể hướng dẫn lập trình viên đến đúng MODULE. Nhưng các trưởng dự án không thỏa mãn với những mánh khóe này.

</template>
</Parallel>

<Parallel>
<template #en>

They could tell a simple story of their simulation, of the way data would be marshaled through an infrastructure, its integrity and routing assured by layers of telecommunications technology. Every detail of that story was in the model, yet the broad arc of the story could not be seen.

</template>
<template #vi>

Họ có thể kể một câu chuyện đơn giản về bộ mô phỏng của mình — cách dữ liệu được truyền qua một hạ tầng, tính toàn vẹn và định tuyến của nó được đảm bảo bởi các lớp công nghệ viễn thông. Mọi chi tiết của câu chuyện đó đều có trong model, nhưng cái nhìn bao quát của câu chuyện lại không thể thấy được.

</template>
</Parallel>

<Parallel>
<template #en>

Some essential concept from the domain was missing. But this time it was not a class or two missing from the object model, it was a missing structure for the model as a whole.

</template>
<template #vi>

Một khái niệm thiết yếu nào đó trong miền bài toán còn thiếu. Nhưng lần này không phải một hay hai class còn thiếu trong object model, mà là thiếu một cấu trúc bao quát cho toàn bộ model.

</template>
</Parallel>

<Parallel>
<template #en>

After the developers mulled over the problem for a week or two, the idea began to jell. They would impose a structure on the design. The entire simulator would be viewed as a series of layers related to aspects of the communications system. The bottom layer would represent the physical infrastructure, the basic ability to transmit bits from one node to another. Then there would be a packet-routing layer that brought together the concerns of how a particular data stream would be directed. Other layers would identify other conceptual levels of the problem. These layers would outline their story of the system.

</template>
<template #vi>

Sau khi các lập trình viên suy ngẫm về vấn đề này trong một vài tuần, ý tưởng bắt đầu hình thành. Họ sẽ áp đặt một cấu trúc lên thiết kế. Toàn bộ bộ mô phỏng sẽ được nhìn nhận như một chuỗi các lớp liên quan đến các khía cạnh của hệ thống thông tin liên lạc. Lớp dưới cùng sẽ biểu diễn hạ tầng vật lý — khả năng cơ bản để truyền bit từ nút này sang nút khác. Tiếp theo là lớp định tuyến gói tin, tập hợp các mối quan tâm về cách một luồng dữ liệu cụ thể sẽ được điều hướng. Các lớp khác sẽ xác định các cấp độ khái niệm khác của vấn đề. Những lớp này sẽ phác thảo câu chuyện của họ về hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

They set out to refactor the code to conform to the new structure. MODULES had to be redefined so as not to span layers. In some cases, object responsibilities were refactored so that each object would clearly belong to one layer. Conversely, throughout this process the definitions of the conceptual layers themselves were refined based on the hands-on experience of applying them. The layers, MODULES, and objects coevolved until, in the end, the entire design followed the contours of this layered structure.

</template>
<template #vi>

Họ bắt đầu tái cấu trúc code để tuân theo cấu trúc mới. Các MODULE phải được định nghĩa lại để không trải qua nhiều lớp. Trong một số trường hợp, trách nhiệm của object được tái cấu trúc để mỗi object rõ ràng thuộc về một lớp. Ngược lại, trong suốt quá trình này, chính định nghĩa của các lớp khái niệm cũng được tinh chỉnh dựa trên kinh nghiệm thực tế khi áp dụng chúng. Các lớp, MODULE và object cùng phát triển song song cho đến khi cuối cùng toàn bộ thiết kế tuân theo đường nét của cấu trúc phân lớp này.

</template>
</Parallel>

<Parallel>
<template #en>

These layers were not MODULES or any other artifact in the code. They were an overarching set of rules that constrained the boundaries and relationships of any particular MODULE or object throughout the design, even at interfaces with other systems.

</template>
<template #vi>

Những lớp này không phải là MODULE hay bất kỳ artifact nào khác trong code. Chúng là một tập hợp quy tắc bao trùm ràng buộc ranh giới và quan hệ của bất kỳ MODULE hay object cụ thể nào trong toàn bộ thiết kế, kể cả ở các interface với hệ thống khác.

</template>
</Parallel>

<Parallel>
<template #en>

Imposing this order brought the design back to comfortable intelligibility. People knew roughly where to look for a particular function. Individuals working independently could make design decisions that were broadly consistent with each other. The complexity ceiling had been lifted.

</template>
<template #vi>

Việc áp đặt trật tự này đã đưa thiết kế trở lại mức dễ hiểu. Mọi người biết đại khái nên tìm một chức năng nhất định ở đâu. Những cá nhân làm việc độc lập có thể đưa ra các quyết định thiết kế nhất quán với nhau. Trần phức tạp đã được nâng lên.

</template>
</Parallel>

<Parallel>
<template #en>

Even with a MODULAR breakdown, a large model can be too complicated to grasp. The MODULES chunk the design into manageable bites, but there may be many of them. Also, modularity does not necessarily bring uniformity to the design. Object to object, package to package, a jumble of design decisions may be applied, each defensible but idiosyncratic.

</template>
<template #vi>

Ngay cả với cách phân chia theo MODULE, một model lớn vẫn có thể quá phức tạp để nắm bắt. Các MODULE chia nhỏ thiết kế thành những phần vừa quản lý được, nhưng có thể có rất nhiều MODULE. Ngoài ra, việc phân module không nhất thiết mang lại sự đồng nhất cho thiết kế. Từ object này sang object khác, từ package này sang package khác, vô số quyết định thiết kế khác nhau có thể được áp dụng — mỗi cái có lý lẽ riêng nhưng lại mang tính đặc thù.

</template>
</Parallel>

<Parallel>
<template #en>

The strict segregation imposed by BOUNDED CONTEXTS prevents corruption and confusion, but it does not, in itself, make it easier to see the system as a whole.

</template>
<template #vi>

Sự phân tách nghiêm ngặt do BOUNDED CONTEXT áp đặt ngăn ngừa sự tham nhũng và nhầm lẫn, nhưng bản thân nó không giúp dễ dàng nhìn toàn hệ thống hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Distillation does help by focusing attention on the CORE DOMAIN and casting other subdomains in their supporting roles. But it is still necessary to understand the supporting elements and their relationships to the CORE DOMAIN-and to each other. And while the CORE DOMAIN would ideally be so clear and easily understood that no additional guidance would be needed, we are not always at that point.

</template>
<template #vi>

Chưng cất giúp ích bằng cách tập trung sự chú ý vào CORE DOMAIN và đặt các subdomain khác vào vai trò hỗ trợ. Nhưng vẫn cần hiểu các phần tử hỗ trợ và mối quan hệ của chúng với CORE DOMAIN — và với nhau. Và trong khi CORE DOMAIN lý tưởng sẽ đủ rõ ràng và dễ hiểu đến mức không cần thêm hướng dẫn, chúng ta không phải lúc nào cũng ở điểm đó.

</template>
</Parallel>

<Parallel>
<template #en>

On a project of any size, people must work somewhat independently on different parts of the system. Without any coordination or rules, a confusion of different styles and distinct solutions to the same problems arises, making it hard to understand how the parts fit together and impossible to see the big picture. Learning about one part of the design will not transfer to other parts, so the project will end up with specialists in different MODULES who cannot help each other outside their narrow range. CONTINUOUS INTEGRATION breaks down and the BOUNDED CONTEXT fragments.

</template>
<template #vi>

Trong một dự án có quy mô bất kỳ, mọi người phải làm việc tương đối độc lập trên các phần khác nhau của hệ thống. Nếu không có sự phối hợp hay quy tắc nào, sự hỗn loạn của nhiều phong cách khác nhau và những giải pháp riêng biệt cho cùng một vấn đề sẽ xuất hiện, khiến khó hiểu các phần khớp với nhau như thế nào và không thể thấy được bức tranh tổng thể. Học về một phần của thiết kế sẽ không chuyển giao sang các phần khác, vì vậy dự án sẽ kết thúc với các chuyên gia ở từng MODULE riêng biệt không thể giúp đỡ nhau bên ngoài phạm vi hẹp của họ. TÍCH HỢP LIÊN TỤC sẽ sụp đổ và BOUNDED CONTEXT bị phân mảnh.

</template>
</Parallel>

<Parallel>
<template #en>

In a large system without any overarching principle that allows elements to be interpreted in terms of their role in patterns that span the whole design, developers cannot see the forest for the trees. We need to be able to understand the role of an individual part in the whole without delving into the details of the whole.

</template>
<template #vi>

Trong một hệ thống lớn không có nguyên tắc bao trùm nào cho phép các phần tử được diễn giải theo vai trò của chúng trong các mẫu trải dài toàn bộ thiết kế, các lập trình viên không thể thấy rừng qua cây. Chúng ta cần có khả năng hiểu vai trò của một phần riêng lẻ trong tổng thể mà không cần đào sâu vào từng chi tiết của tổng thể đó.

</template>
</Parallel>

<Parallel>
<template #en>

A "large-scale structure" is a language that lets you discuss and understand the system in broad strokes. A set of high-level concepts or rules, or both, establishes a pattern of design for an entire system. This organizing principle can guide design as well as aid understanding. It helps coordinate independent work because there is a shared concept of the big picture: how the roles of various parts shape the whole.

</template>
<template #vi>

Một "cấu trúc quy mô lớn" là ngôn ngữ cho phép bạn thảo luận và hiểu hệ thống ở mức tổng quát. Một tập hợp các khái niệm hoặc quy tắc cấp cao, hoặc cả hai, thiết lập một mẫu thiết kế cho toàn bộ hệ thống. Nguyên tắc tổ chức này có thể hướng dẫn thiết kế cũng như hỗ trợ hiểu biết. Nó giúp phối hợp công việc độc lập vì có một khái niệm chung về bức tranh lớn: vai trò của các phần khác nhau định hình tổng thể như thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

Devise a pattern of rules or roles and relationships that will span the entire system and that allows some understanding of each part's place in the whole-even without detailed knowledge of the part's responsibility.

</template>
<template #vi>

Hãy tạo ra một mẫu quy tắc, vai trò và quan hệ trải dài toàn bộ hệ thống và cho phép hiểu được vị trí của từng phần trong tổng thể — ngay cả khi không có kiến thức chi tiết về trách nhiệm của phần đó.

</template>
</Parallel>

<Parallel>
<template #en>

Structure may be confined to one BOUNDED CONTEXT but will usually span more than one, providing the conceptual organization to hold together all the teams and subsystems involved in the project. A good structure gives insight into the model and complements distillation.

</template>
<template #vi>

Cấu trúc có thể giới hạn trong một BOUNDED CONTEXT nhưng thường sẽ trải dài qua nhiều hơn một, cung cấp tổ chức khái niệm để gắn kết tất cả các nhóm và hệ thống con tham gia vào dự án. Một cấu trúc tốt đưa ra cái nhìn sâu sắc về model và bổ sung cho việc chưng cất.

</template>
</Parallel>

<Parallel>
<template #en>

You can't represent most large-scale structures in UML, and you don't need to. Most large-scale structures shape and explain the model and design but do not appear in it. They provide an extra level of communication about the design. In the examples of this chapter, you'll see many informal UML diagrams on which I've superimposed information about the large-scale structure.

</template>
<template #vi>

Bạn không thể biểu diễn hầu hết các cấu trúc quy mô lớn bằng UML, và bạn cũng không cần phải làm vậy. Hầu hết các cấu trúc quy mô lớn định hình và giải thích model và thiết kế nhưng không xuất hiện trong đó. Chúng cung cấp thêm một cấp độ giao tiếp về thiết kế. Trong các ví dụ của chương này, bạn sẽ thấy nhiều sơ đồ UML không chính thức mà tôi đã chồng lên thông tin về cấu trúc quy mô lớn.

</template>
</Parallel>

<Parallel>
<template #en>

When a team is reasonably small and the model is not too complicated, decomposition into well-named MODULES, a certain amount of distillation, and informal coordination among developers can be sufficient to keep the model organized.

</template>
<template #vi>

Khi một nhóm có quy mô tương đối nhỏ và model không quá phức tạp, việc phân rã thành các MODULE có tên rõ ràng, một mức độ chưng cất nhất định, và sự phối hợp không chính thức giữa các lập trình viên có thể đủ để giữ cho model có tổ chức.

</template>
</Parallel>

<Parallel>
<template #en>

Large-scale structure can save a project, but an ill-fitting structure can severely hinder development. This chapter explores patterns for successfully structuring a design at this level.

</template>
<template #vi>

Cấu trúc quy mô lớn có thể cứu một dự án, nhưng một cấu trúc không phù hợp có thể cản trở nghiêm trọng việc phát triển. Chương này khám phá các mẫu để cấu trúc hóa thiết kế thành công ở cấp độ này.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch16/misc-086.png" alt="illustration" />

