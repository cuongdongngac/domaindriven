---
title: "EVOLVING ORDER"
description: "Trật tự tiến hóa"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 16: Cấu trúc quy mô lớn</span><span class=\"nav-en\">Chapter 16: Large-Scale Structure</span></span>"
  link: "/ch16/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ẩn dụ hệ thống</span><span class=\"nav-en\">SYSTEM METAPHOR</span></span>"
  link: "/ch16/system-metaphor"
---

<BiHeading anchor="evolving-order" en="EVOLVING ORDER" vi="Trật tự tiến hóa" />

<Parallel>
<template #en>

Many developers have experienced the cost of an unstructured design. To avoid anarchy, projects impose architectures that constrain development in various ways. Some technical architectures do solve technical problems, such as networking or data persistence, but when architectures start venturing into the arena of the application and domain model, they can create problems of their own. They often prevent the developers from creating designs and models that work well for the specifics of the problem. The most ambitious ones can even take away from application developers the familiarity and technical power of the programming language itself. And whether technical or domain oriented, architectures that freeze a lot of upfront design decisions can become a straitjacket as requirements change and as understanding deepens.

</template>
<template #vi>

Nhiều lập trình viên đã trải qua cái giá của một thiết kế không có cấu trúc. Để tránh tình trạng hỗn loạn, các dự án áp đặt các kiến trúc ràng buộc việc phát triển theo nhiều cách khác nhau. Một số kiến trúc kỹ thuật có giải quyết các vấn đề kỹ thuật như kết nối mạng hay lưu trữ dữ liệu, nhưng khi kiến trúc bắt đầu lấn sang lĩnh vực ứng dụng và domain model, chúng có thể tạo ra những vấn đề riêng của mình. Chúng thường ngăn các lập trình viên tạo ra những thiết kế và model hoạt động tốt với các đặc thù cụ thể của vấn đề. Những cái tham vọng nhất thậm chí có thể tước đi khỏi tay lập trình viên ứng dụng sự quen thuộc và sức mạnh kỹ thuật của chính ngôn ngữ lập trình. Và dù thiên về kỹ thuật hay hướng đến miền bài toán, các kiến trúc đóng băng nhiều quyết định thiết kế trước đó có thể trở thành chiếc áo tù khi yêu cầu thay đổi và hiểu biết ngày càng sâu hơn.

</template>
</Parallel>

<Parallel>
<template #en>

While some technical architectures (such as J2EE) have become prominent over the years, large-scale structure in the domain layer has not been explored much. Needs vary widely from one application to the next.

</template>
<template #vi>

Trong khi một số kiến trúc kỹ thuật (như J2EE) đã trở nên nổi bật qua các năm, cấu trúc quy mô lớn trong lớp domain vẫn chưa được khám phá nhiều. Nhu cầu rất khác nhau giữa các ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

An up-front imposition of a large-scale structure is likely to be costly. As development proceeds, you will almost certainly find a more suitable structure, and you may even find that the prescribed structure is prohibiting you from taking a design route that would greatly clarify or simplify the application. You may be able to use some of the structure, but you're forgoing opportunities. Your work slows down as you try workarounds or try to negotiate with the architects. But your managers think the architecture is done. It was supposed to make this application easy, so why aren't you working on the application instead of dealing with all these architecture problems? The managers and architecture teams may even be open to input, but if each change is a heroic battle, it is too exhausting.

</template>
<template #vi>

Việc áp đặt một cấu trúc quy mô lớn từ trước có khả năng tốn kém. Khi phát triển tiến triển, bạn gần như chắc chắn sẽ tìm thấy một cấu trúc phù hợp hơn, và bạn thậm chí có thể thấy rằng cấu trúc đã định sẵn đang ngăn bạn đi theo một hướng thiết kế có thể làm sáng tỏ hoặc đơn giản hóa ứng dụng đáng kể. Bạn có thể sử dụng được một phần của cấu trúc, nhưng bạn đang bỏ lỡ những cơ hội. Công việc của bạn chậm lại khi bạn cố tìm cách vòng tránh hoặc đàm phán với nhóm kiến trúc. Nhưng các quản lý lại nghĩ kiến trúc đã xong rồi. Đáng lẽ nó phải làm cho ứng dụng này dễ dàng hơn, vậy sao bạn không làm ứng dụng thay vì đối phó với đủ mọi vấn đề kiến trúc này? Các quản lý và nhóm kiến trúc thậm chí có thể sẵn sàng tiếp thu ý kiến, nhưng nếu mỗi thay đổi là một cuộc chiến anh hùng, nó quá mệt mỏi.

</template>
</Parallel>

<Parallel>
<template #en>

Design free-for-alls produce systems no one can make sense of as a whole, and they are very difficult to maintain. But architectures can straitjacket a project with up-front design assumptions and take too much power away from the developers/designers of particular parts of the application. Soon, developers will dumb down the application to fit the structure, or they will subvert it and have no structure at all, bringing back the problems of uncoordinated development.

</template>
<template #vi>

Thiết kế tự do hoàn toàn tạo ra những hệ thống không ai có thể hiểu được toàn bộ, và chúng rất khó bảo trì. Nhưng các kiến trúc cũng có thể bóp nghẹt một dự án với các giả định thiết kế trước đó và lấy đi quá nhiều quyền năng từ tay các lập trình viên/thiết kế viên của từng phần cụ thể của ứng dụng. Sớm thôi, các lập trình viên sẽ hạ cấp ứng dụng xuống để vừa với cấu trúc, hoặc họ sẽ phá vỡ nó và không có cấu trúc nào cả, đưa trở lại những vấn đề của việc phát triển thiếu phối hợp.

</template>
</Parallel>

<Parallel>
<template #en>

The problem is not the existence of guiding rules, but rather the rigidity and source of those rules. If the rules governing the design really fit the circumstances, they will not get in the way but actually push development in a helpful direction, as well as provide consistency.

</template>
<template #vi>

Vấn đề không phải là sự tồn tại của các quy tắc hướng dẫn, mà là tính cứng nhắc và nguồn gốc của những quy tắc đó. Nếu các quy tắc chi phối thiết kế thực sự phù hợp với hoàn cảnh, chúng sẽ không cản trở mà thực sự đẩy việc phát triển theo hướng có ích, đồng thời mang lại sự nhất quán.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

Let this conceptual large-scale structure evolve with the application, possibly changing to a completely different type of structure along the way. Don't overconstrain the detailed design and model decisions that must be made with detailed knowledge.

</template>
<template #vi>

Hãy để cấu trúc khái niệm quy mô lớn này phát triển cùng với ứng dụng, có thể thay đổi sang một kiểu cấu trúc hoàn toàn khác trong quá trình đó. Đừng ràng buộc quá mức các quyết định thiết kế và model chi tiết vốn phải được đưa ra dựa trên kiến thức chi tiết.

</template>
</Parallel>

<Parallel>
<template #en>

Individual parts have natural or useful ways of being organized and expressed that may not apply to the whole, so imposing global rules makes these parts less ideal. Choosing to use a large-scale structure favors manageability of the model as a whole over optimal structuring of the individual parts. Therefore, there will be some compromise between unifying structure and freedom to express individual components in the most natural way. This can be mitigated by selecting the structure based on actual experience and knowledge of the domain and by avoiding over-constrictive structures. A really nice fit of structure to domain and requirements actually makes detailed modeling and design easier, by helping to quickly eliminate a lot of options.

</template>
<template #vi>

Các phần riêng lẻ có những cách tổ chức và biểu đạt tự nhiên hoặc hữu ích có thể không áp dụng được cho toàn bộ, vì vậy việc áp đặt các quy tắc toàn cục khiến những phần này kém lý tưởng hơn. Việc chọn sử dụng một cấu trúc quy mô lớn ưu tiên khả năng quản lý model tổng thể hơn việc cấu trúc tối ưu từng phần riêng lẻ. Do đó, sẽ có sự thỏa hiệp giữa cấu trúc thống nhất và sự tự do biểu đạt từng thành phần theo cách tự nhiên nhất. Điều này có thể được giảm nhẹ bằng cách chọn cấu trúc dựa trên kinh nghiệm thực tế và kiến thức về miền bài toán, và bằng cách tránh các cấu trúc quá gò bó. Một cấu trúc thực sự phù hợp với miền bài toán và yêu cầu sẽ thực sự giúp việc modeling và thiết kế chi tiết dễ dàng hơn, bằng cách giúp nhanh chóng loại bỏ nhiều lựa chọn.

</template>
</Parallel>

<Parallel>
<template #en>

The structure can also give shortcuts to design decisions that could, in principle, be found by working on the individual object level, but would, in practice, take too long and have inconsistent results. Of course, continuous refactoring is still necessary, but this will make it a more manageable process and can help make different people come up with consistent solutions.

</template>
<template #vi>

Cấu trúc cũng có thể cung cấp các lối tắt cho các quyết định thiết kế mà về nguyên tắc có thể tìm ra ở cấp độ object riêng lẻ, nhưng trong thực tế sẽ mất quá nhiều thời gian và cho kết quả không nhất quán. Tất nhiên, việc tái cấu trúc liên tục vẫn cần thiết, nhưng điều này sẽ làm cho quá trình đó có thể quản lý được hơn và có thể giúp những người khác nhau đưa ra các giải pháp nhất quán.

</template>
</Parallel>

<Parallel>
<template #en>

A large-scale structure generally needs to be applicable across BOUNDED CONTEXTS. Through iteration on a real project, a structure will lose features that tightly bind it to a particular model and evolve features that correspond to CONCEPTUAL CONTOURS of the domain. This doesn't mean that it will have no assumptions about the model, but it will not impose upon the entire project ideas tailored to a particular local situation. It has to leave freedom for development teams in distinct CONTEXTS to vary the model in ways that address their local needs.

</template>
<template #vi>

Một cấu trúc quy mô lớn nhìn chung cần áp dụng được trên nhiều BOUNDED CONTEXT. Qua các vòng lặp trên một dự án thực tế, một cấu trúc sẽ mất đi những tính năng gắn chặt nó với một model cụ thể và phát triển những tính năng tương ứng với ĐƯỜNG NÉT KHÁI NIỆM của miền bài toán. Điều này không có nghĩa là nó sẽ không có giả định nào về model, nhưng nó sẽ không áp đặt lên toàn bộ dự án những ý tưởng được thiết kế riêng cho một tình huống cục bộ cụ thể. Nó phải để lại sự tự do cho các nhóm phát triển trong các CONTEXT khác nhau để thay đổi model theo những cách phù hợp với nhu cầu cục bộ của họ.

</template>
</Parallel>

<Parallel>
<template #en>

Also, large-scale structures must accommodate practical constraints on development. For example, designers may have no control over the model of some parts of the system, especially in the case of external or legacy subsystems. This could be handled by changing the structure to better fit the specific external elements. It could be handled by specifying ways in which the application relates to externals. It might be handled by making the structure loose enough to flex around awkward realities.

</template>
<template #vi>

Ngoài ra, các cấu trúc quy mô lớn phải phù hợp với các ràng buộc thực tế về phát triển. Ví dụ, các nhà thiết kế có thể không kiểm soát được model của một số phần của hệ thống, đặc biệt là trong trường hợp các hệ thống con bên ngoài hoặc kế thừa. Điều này có thể được xử lý bằng cách thay đổi cấu trúc để phù hợp hơn với các phần tử bên ngoài cụ thể. Có thể xử lý bằng cách chỉ định các cách ứng dụng liên kết với các thành phần bên ngoài. Cũng có thể xử lý bằng cách làm cho cấu trúc đủ lỏng để uốn dẻo quanh những thực tế khó xử.

</template>
</Parallel>

<Parallel>
<template #en>

Unlike the CONTEXT MAP, a large-scale structure is optional. One should be imposed when costs and benefits favor it, and when a fitting structure is found. In fact, it is not needed for systems that are simple enough to be understood when broken into MODULES. Largescale structure should be applied when a structure can be found that greatly clarifies the system without forcing unnatural constraints on model development. Because an ill-fitting structure is worse than none, it is best not to shoot for comprehensiveness, but rather to find a minimal set that solves the problems that have emerged. Less is more.

</template>
<template #vi>

Khác với CONTEXT MAP, cấu trúc quy mô lớn là tùy chọn. Nên áp dụng nó khi chi phí và lợi ích nghiêng về phía có lợi, và khi tìm được một cấu trúc phù hợp. Thực ra, nó không cần thiết với các hệ thống đơn giản đủ để hiểu khi chia thành các MODULE. Cấu trúc quy mô lớn nên được áp dụng khi tìm được một cấu trúc làm sáng tỏ hệ thống đáng kể mà không áp đặt các ràng buộc bất tự nhiên lên việc phát triển model. Vì một cấu trúc không phù hợp còn tệ hơn không có cấu trúc, tốt nhất không nên hướng đến sự toàn diện mà hãy tìm một tập tối giản giải quyết những vấn đề đã xuất hiện. Ít hơn là nhiều hơn.

</template>
</Parallel>

<Parallel>
<template #en>

A large-scale structure can be very helpful and still have a few exceptions, but those exceptions need to be flagged somehow, so that developers can assume the structure is being followed unless otherwise noted. And if those exceptions start to get numerous, the structure needs to be changed or discarded.

</template>
<template #vi>

Một cấu trúc quy mô lớn có thể rất hữu ích và vẫn có một vài ngoại lệ, nhưng những ngoại lệ đó cần được đánh dấu theo một cách nào đó để các lập trình viên có thể giả định cấu trúc đang được tuân theo trừ khi có ghi chú khác. Và nếu những ngoại lệ đó bắt đầu nhiều lên, cấu trúc cần được thay đổi hoặc bỏ đi.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

Khối này không thể giải mã được trong bản transcript gốc.

</template>
</Parallel>

<Parallel>
<template #en>

As mentioned, it is no mean feat to create a structure that gives the necessary freedom to developers while still averting chaos. Although a lot of work has been done on technical architecture for software systems, little has been published on the structuring of the domain layer. Some approaches weaken the object-oriented paradigm, such as those that break down the domain by application task or by use case. This whole area is still undeveloped. I've observed a few general patterns of large-scale structures that have emerged on various projects. I'll discuss four in this chapter. One of these may fit your needs or lead to ideas for a structure tailored to your project.

</template>
<template #vi>

Như đã đề cập, không phải là chuyện tầm thường khi tạo ra một cấu trúc vừa cho phép lập trình viên có đủ tự do vừa ngăn chặn tình trạng hỗn loạn. Mặc dù đã có nhiều công việc về kiến trúc kỹ thuật cho các hệ thống phần mềm, ít có tài liệu về cấu trúc hóa lớp domain. Một số phương pháp làm yếu đi mô hình hướng đối tượng, chẳng hạn như những cách phân rã miền bài toán theo nhiệm vụ ứng dụng hoặc theo use case. Toàn bộ lĩnh vực này vẫn còn kém phát triển. Tôi đã quan sát được một vài mẫu chung về cấu trúc quy mô lớn đã xuất hiện trong các dự án khác nhau. Tôi sẽ thảo luận về bốn mẫu trong chương này. Một trong số chúng có thể phù hợp với nhu cầu của bạn hoặc gợi ra ý tưởng cho một cấu trúc phù hợp với dự án của bạn.

</template>
</Parallel>

