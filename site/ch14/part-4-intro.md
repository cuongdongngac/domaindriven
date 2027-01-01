---
title: "Part IV: Strategic Design"
description: "Phần IV: Thiết kế chiến lược"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Khủng hoảng cũng là cơ hội</span><span class=\"nav-en\">Crisis as Opportunity</span></span>"
  link: "/ch13/crisis-as-opportunity"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 14: Giữ gìn tính nguyên vẹn của mô hình</span><span class=\"nav-en\">Chapter 14: Maintaining Model Integrity</span></span>"
  link: "/ch14/chapter-intro"
---

<BiHeading :level="1" anchor="part-4-intro" en="Part IV: Strategic Design" vi="Phần IV: Thiết kế chiến lược" />

<Parallel>
<template #en>

As systems grow too complex to know completely at the level of individual objects, we need techniques for manipulating and comprehending large models. This part of the book presents principles that enable the modeling process to scale up to very complicated domains. Most such decisions must be made at team level or even negotiated between teams. These are the decisions where design and politics often intersect.

</template>
<template #vi>

Khi hệ thống phát triển đến mức quá phức tạp để hiểu toàn bộ ở cấp độ từng đối tượng riêng lẻ, chúng ta cần các kỹ thuật để thao tác và nắm bắt những mô hình lớn. Phần này của cuốn sách trình bày các nguyên tắc cho phép quá trình tạo mô hình mở rộng lên những miền rất phức tạp. Hầu hết các quyết định như vậy phải được đưa ra ở cấp nhóm, thậm chí cần thương lượng giữa các nhóm. Đây là những quyết định mà thiết kế và chính trị tổ chức thường giao thoa nhau.

</template>
</Parallel>

<Parallel>
<template #en>

The goal of the most ambitious enterprise system is a tightly integrated system spanning the entire business. Yet the entire business model for almost any such organization is too large and complex to manage or even understand as a single unit. The system must be broken into smaller parts, in both concept and implementation. The challenge is to accomplish this modularity without losing the benefits of integration, allowing different parts of the system to interoperate to support the coordination of various business operations. A monolithic, all-encompassing domain model will be unwieldy and loaded with subtle duplications and contradictions. A set of small, distinct subsystems glued together with ad hoc interfaces will lack the power to solve enterprise-wide problems and allows consistency problems to arise at every integration point. The pitfalls of both extremes can be avoided with a systematic, evolving design strategy.

</template>
<template #vi>

Mục tiêu của những hệ thống doanh nghiệp tham vọng nhất là một hệ thống tích hợp chặt chẽ trải rộng toàn bộ hoạt động kinh doanh. Tuy nhiên, mô hình nghiệp vụ toàn diện của gần như mọi tổ chức như vậy đều quá lớn và phức tạp để quản lý hay thậm chí hiểu như một đơn vị duy nhất. Hệ thống buộc phải được chia thành các phần nhỏ hơn, cả về mặt khái niệm lẫn triển khai. Thách thức nằm ở chỗ thực hiện sự phân tách này mà không mất đi lợi ích của tích hợp, cho phép các phần khác nhau của hệ thống phối hợp để hỗ trợ các hoạt động nghiệp vụ. Một mô hình miền đơn khối bao trùm tất cả sẽ trở nên cồng kềnh và chứa đầy các trùng lặp, mâu thuẫn tinh vi. Một tập hợp các hệ thống con nhỏ lẻ, gắn kết với nhau bằng các giao diện tùy tiện sẽ thiếu năng lực giải quyết các vấn đề toàn doanh nghiệp và để lộ ra những vấn đề nhất quán tại mọi điểm tích hợp. Cả hai thái cực đều có thể tránh được với một chiến lược thiết kế có hệ thống và liên tục phát triển.

</template>
</Parallel>

<Parallel>
<template #en>

Even at this scale, domain-driven design does not produce models unconnected to the implementation. Every decision must have a direct impact on system development, or else it is irrelevant. Strategic design principles must guide design decisions to reduce the interdependence of parts and improve clarity without losing critical interoperability and synergy. They must focus the model to capture the conceptual core of the system, the "vision" of the system. And they must do all this without bogging the project down. To help accomplish these goals, Part IV explores three broad themes: context, distillation, and large-scale structure.

</template>
<template #vi>

Ngay ở quy mô này, thiết kế hướng miền vẫn không tạo ra các mô hình tách rời khỏi việc triển khai. Mọi quyết định phải có tác động trực tiếp đến quá trình phát triển hệ thống, nếu không thì nó chẳng có ý nghĩa gì. Các nguyên tắc thiết kế chiến lược phải định hướng các quyết định thiết kế để giảm sự phụ thuộc lẫn nhau giữa các phần và cải thiện sự rõ ràng mà không mất đi khả năng tương tác và cộng hưởng thiết yếu. Chúng phải tập trung mô hình để nắm bắt cốt lõi khái niệm của hệ thống, "tầm nhìn" của hệ thống. Và chúng phải làm tất cả điều này mà không làm dự án sa lầy. Để đạt được những mục tiêu đó, Phần IV khám phá ba chủ đề lớn: context, chắt lọc, và cấu trúc quy mô lớn.

</template>
</Parallel>

<Parallel>
<template #en>

Context, the least obvious of the principles, is actually the most fundamental. A successful model, large or small, has to be logically consistent throughout, without contradictory or overlapping definitions. Enterprise systems sometimes integrate subsystems with varying origins or have applications so distinct that very little in the domain is viewed in the same light. It may be asking too much to unify the models implicit in these disparate parts. By explicitly defining a BOUNDED CONTEXT within which a model applies and then, when necessary, defining its relationship with other contexts, the modeler can avoid bastardizing the model.

</template>
<template #vi>

Context là nguyên tắc ít hiển nhiên nhất trong số các nguyên tắc, nhưng thực ra nó lại là nền tảng nhất. Một mô hình thành công, dù lớn hay nhỏ, đều phải nhất quán về mặt logic xuyên suốt, không có các định nghĩa mâu thuẫn hay chồng chéo nhau. Các hệ thống doanh nghiệp đôi khi tích hợp các hệ thống con có nguồn gốc khác nhau, hoặc có các ứng dụng khác biệt đến mức rất ít khía cạnh trong miền được nhìn nhận theo cùng một cách. Yêu cầu thống nhất các mô hình ẩn trong những phần rời rạc đó có thể là đòi hỏi quá mức. Bằng cách xác định tường minh một bối cảnh giới hạn (bounded context) trong đó mô hình được áp dụng, rồi khi cần thiết, định nghĩa mối quan hệ của nó với các context khác, người thiết kế mô hình có thể tránh làm hỏng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

Distillation reduces the clutter and focuses attention appropriately. Often a great deal of effort is spent on peripheral issues in the domain. The overall domain model needs to make prominent the most value-adding and special aspects of your system and be structured to give that part as much power as possible. While some supporting components are critical, they must be put into their proper perspective. This focus not only helps to direct efforts toward vital parts of the system, but it keeps the vision of the system from being lost. Strategic distillation can bring clarity to a large model. And with a clearer view, the design of the CORE DOMAIN can be made more useful.

</template>
<template #vi>

Chắt lọc giảm bớt những thứ rối rắm và tập trung sự chú ý đúng chỗ. Thông thường, một lượng lớn công sức bị tiêu tốn vào những vấn đề ngoại vi trong miền. Mô hình miền tổng thể cần làm nổi bật những khía cạnh tạo giá trị nhất và đặc trưng nhất của hệ thống, đồng thời được cấu trúc để trao cho phần đó nhiều sức mạnh nhất có thể. Trong khi một số thành phần hỗ trợ là thiết yếu, chúng phải được đặt vào đúng vị trí của mình. Sự tập trung này không chỉ giúp định hướng nỗ lực vào các phần quan trọng của hệ thống, mà còn giữ cho tầm nhìn của hệ thống không bị mất đi. Chắt lọc chiến lược có thể mang lại sự rõ ràng cho một mô hình lớn. Và với cái nhìn rõ hơn, thiết kế của CORE DOMAIN có thể trở nên hữu ích hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Large-scale structure completes the picture. In a very complex model, you may not see the forest for the trees. Distillation helps, by focusing the attention on the core and presenting the other elements in their supporting roles, but the relationships can still be too confusing without an overarching theme, applying some system-wide design elements and patterns. I'll give an overview of a few approaches to large-scale structure and then go into depth on one such pattern, RESPONSIBILITY LAYERS, to explore the implications of using such a structure. The specific structures discussed are only examples; they are not a comprehensive catalog. New ones should be invented as needed, or these should be modified, through a process of EVOLVING ORDER. Some such structure can bring a uniformity to the design that accelerates development and improves integration.

</template>
<template #vi>

Cấu trúc quy mô lớn hoàn thiện bức tranh tổng thể. Trong một mô hình rất phức tạp, bạn có thể không thấy rừng vì cây. Chắt lọc giúp ích bằng cách tập trung sự chú ý vào phần cốt lõi và trình bày các yếu tố khác ở vị trí hỗ trợ, nhưng các mối quan hệ vẫn có thể quá rối rắm nếu thiếu một chủ đề bao quát áp dụng một số yếu tố và pattern thiết kế xuyên suốt hệ thống. Tôi sẽ tổng quan một vài cách tiếp cận cấu trúc quy mô lớn, sau đó đi sâu vào một pattern như vậy là RESPONSIBILITY LAYERS, để khám phá những hệ quả của việc dùng cấu trúc đó. Các cấu trúc cụ thể được bàn đến chỉ là ví dụ; chúng không phải là danh mục đầy đủ. Cần phát minh thêm những cái mới khi cần, hoặc điều chỉnh các cái này, thông qua quá trình EVOLVING ORDER. Một số cấu trúc như vậy có thể mang lại sự nhất quán cho thiết kế, giúp tăng tốc độ phát triển và cải thiện tích hợp.

</template>
</Parallel>

<Parallel>
<template #en>

These three principles, useful separately but particularly powerful taken together, help to produce good designs-even in a sprawling system that no one completely understands. Large-scale structure brings consistency to disparate parts to help those parts mesh. Structure and distillation make the complex relationships between parts comprehensible while keeping the big picture in view. BOUNDED CONTEXTS allow work to proceed in different parts without corrupting the model or unintentionally fragmenting it. Adding these concepts to the team's UBIQUITOUS LANGUAGE helps developers work out their own solutions.

</template>
<template #vi>

Ba nguyên tắc này, dù hữu ích khi đứng riêng, nhưng đặc biệt mạnh mẽ khi kết hợp với nhau, giúp tạo ra những thiết kế tốt ngay cả trong một hệ thống trải rộng mà không ai hiểu trọn vẹn. Cấu trúc quy mô lớn mang lại sự nhất quán cho các phần rời rạc để giúp chúng khớp với nhau. Cấu trúc và chắt lọc làm cho các mối quan hệ phức tạp giữa các phần trở nên dễ hiểu trong khi vẫn giữ được bức tranh toàn cảnh. Bounded context cho phép công việc tiến hành ở các phần khác nhau mà không làm hỏng mô hình hay vô tình chia cắt nó. Thêm những khái niệm này vào UBIQUITOUS LANGUAGE của nhóm giúp các lập trình viên tự tìm ra giải pháp của mình.

</template>
</Parallel>

<Parallel>
<template #en>

This page intentionally left blank

</template>
<template #vi>

Trang này được cố tình để trắng.

</template>
</Parallel>

