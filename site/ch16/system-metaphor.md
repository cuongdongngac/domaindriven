---
title: "SYSTEM METAPHOR"
description: "Ẩn dụ hệ thống"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trật tự tiến hóa</span><span class=\"nav-en\">EVOLVING ORDER</span></span>"
  link: "/ch16/evolving-order"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các lớp trách nhiệm</span><span class=\"nav-en\">RESPONSIBILITY LAYERS</span></span>"
  link: "/ch16/responsibility-layers"
---

<BiHeading anchor="system-metaphor" en="SYSTEM METAPHOR" vi="Ẩn dụ hệ thống" />

<Parallel>
<template #en>

Metaphorical thinking is pervasive in software development, especially with models. But the Extreme Programming practice of "metaphor" has come to mean a particular way of using a metaphor to bring order to the development of a whole system.

</template>
<template #vi>

Tư duy ẩn dụ có mặt khắp nơi trong phát triển phần mềm, đặc biệt với các model. Nhưng thực hành "ẩn dụ" của Extreme Programming đã mang một ý nghĩa cụ thể — một cách sử dụng ẩn dụ để tạo trật tự cho việc phát triển toàn bộ hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

Just as a firewall can save a building from a fire raging through neighboring buildings, a software "firewall" protects the local network from the dangers of the larger networks outside. This metaphor has influenced network architectures and shaped a whole product category. Multiple competing firewalls-developed independently, understood to be somewhat interchangeable-are available for consumers. Novices to networking readily grasp the concept. This shared understanding throughout the industry and among customers is due in no small part to the metaphor.

</template>
<template #vi>

Giống như một bức tường lửa có thể cứu một tòa nhà khỏi đám cháy đang lan qua các tòa nhà lân cận, "tường lửa" phần mềm bảo vệ mạng cục bộ khỏi những nguy hiểm của các mạng bên ngoài lớn hơn. Ẩn dụ này đã ảnh hưởng đến các kiến trúc mạng và định hình cả một danh mục sản phẩm. Nhiều tường lửa cạnh tranh — được phát triển độc lập, được hiểu là có thể thay thế cho nhau — có sẵn cho người tiêu dùng. Người mới làm quen với mạng máy tính dễ dàng nắm bắt khái niệm. Sự hiểu biết chung này trong toàn ngành và trong số các khách hàng một phần không nhỏ là nhờ ẩn dụ.

</template>
</Parallel>

<Parallel>
<template #en>

Yet it is an inexact analogy, and its power cuts both ways. The use of the firewall metaphor has led to development of software barriers that are sometimes insufficiently selective and impede desirable exchanges, while offering no protection against threats originating within the wall. Wireless LANs, for example, are vulnerable. The clarity of the firewall has been a boon, but all metaphors carry baggage. 1

</template>
<template #vi>

Tuy nhiên, đó là một sự tương tự không chính xác, và sức mạnh của nó có hai mặt. Việc sử dụng ẩn dụ tường lửa đã dẫn đến sự phát triển các rào cản phần mềm đôi khi không đủ chọn lọc và cản trở các trao đổi đáng mong muốn, trong khi không cung cấp sự bảo vệ trước các mối đe dọa bắt nguồn từ bên trong bức tường. Ví dụ, mạng LAN không dây dễ bị tổn thương. Sự rõ ràng của tường lửa là một lợi ích, nhưng mọi ẩn dụ đều mang theo hành lý.

</template>
</Parallel>

<Parallel>
<template #en>

Software designs tend to be very abstract and hard to grasp. Developers and users alike need tangible ways to understand the system and share a view of the system as a whole.

</template>
<template #vi>

Các thiết kế phần mềm có xu hướng rất trừu tượng và khó nắm bắt. Cả lập trình viên lẫn người dùng đều cần những cách cụ thể để hiểu hệ thống và chia sẻ cái nhìn về hệ thống như một tổng thể.

</template>
</Parallel>

<Parallel>
<template #en>

On one level, metaphor runs so deeply in the way we think that it pervades every design. Systems have "layers" that "lay on top" of each other. They have "kernels" at their "centers." But sometimes a metaphor comes along that can convey the central theme of a whole design and provide a shared understanding among all team members.

</template>
<template #vi>

Ở một mức độ nào đó, ẩn dụ ăn sâu đến mức nó thấm vào mọi thiết kế. Các hệ thống có các "lớp" "nằm lên trên" nhau. Chúng có các "nhân" ở "trung tâm". Nhưng đôi khi có một ẩn dụ xuất hiện có thể truyền đạt chủ đề trung tâm của toàn bộ thiết kế và cung cấp sự hiểu biết chung cho tất cả các thành viên trong nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

When this happens, the system is actually shaped by the metaphor. A developer will make design decisions consistent with the system metaphor. This consistency will enable other developers to interpret the many parts of a complex system in terms of the same metaphor. The developers and experts have a reference point in discussions that may be more concrete than the model itself.

</template>
<template #vi>

Khi điều đó xảy ra, hệ thống thực sự được định hình bởi ẩn dụ. Một lập trình viên sẽ đưa ra các quyết định thiết kế nhất quán với ẩn dụ hệ thống. Sự nhất quán này sẽ giúp các lập trình viên khác diễn giải nhiều phần của một hệ thống phức tạp theo cùng một ẩn dụ. Các lập trình viên và chuyên gia có một điểm tham chiếu trong các cuộc thảo luận có thể còn cụ thể hơn chính bản thân model.

</template>
</Parallel>

<Parallel>
<template #en>

1. SYSTEMMETAPHOR finally made sense to me when I heard Ward Cunningham use this firewall example in a workshop lecture.

</template>
<template #vi>

Chú thích 1: ẨN DỤ HỆ THỐNG cuối cùng đã có ý nghĩa với tôi khi tôi nghe Ward Cunningham sử dụng ví dụ tường lửa này trong một bài giảng hội thảo.

</template>
</Parallel>

<Parallel>
<template #en>

A SYSTEM METAPHOR is a loose, easily understood, large-scale structure that it is harmonious with the object paradigm. Because the SYSTEM METAPHOR is only an analogy to the domain anyway, different models can map to it in an approximate way, which allows it to be applied in multiple BOUNDED CONTEXTS, helping to coordinate work between them.

</template>
<template #vi>

ẨN DỤ HỆ THỐNG là một cấu trúc quy mô lớn lỏng lẻo, dễ hiểu, hòa hợp với mô hình đối tượng. Vì ẨN DỤ HỆ THỐNG chỉ là một sự tương tự với miền bài toán, các model khác nhau có thể ánh xạ vào nó theo cách xấp xỉ, cho phép nó được áp dụng trong nhiều BOUNDED CONTEXT, giúp phối hợp công việc giữa chúng.

</template>
</Parallel>

<Parallel>
<template #en>

SYSTEM METAPHOR has become a popular approach because it is one of the core practices of Extreme Programming (Beck 2000). Unfortunately, few projects have found really useful METAPHORS, and people have tried to push the idea into domains where it is counterproductive. A persuasive metaphor introduces the risk that the design will take on aspects of the analogy that are not desirable for the problem at hand, or that the analogy, while seductive, may not be apt.

</template>
<template #vi>

ẨN DỤ HỆ THỐNG đã trở thành một cách tiếp cận phổ biến vì nó là một trong các thực hành cốt lõi của Extreme Programming (Beck 2000). Thật không may, ít dự án tìm được những ẨN DỤ thực sự hữu ích, và mọi người đã cố đẩy ý tưởng này vào các miền nơi nó phản tác dụng. Một ẩn dụ thuyết phục tạo ra rủi ro là thiết kế sẽ tiếp nhận các khía cạnh của sự tương tự không mong muốn cho vấn đề đang giải quyết, hoặc rằng sự tương tự, dù hấp dẫn, có thể không chính xác.

</template>
</Parallel>

<Parallel>
<template #en>

That said, SYSTEM METAPHOR is a well-known form of largescale structure that is useful on some projects, and it nicely illustrates the general concept of a structure.

</template>
<template #vi>

Điều đó nói rồi, ẨN DỤ HỆ THỐNG là một dạng cấu trúc quy mô lớn được biết đến rộng rãi, có ích với một số dự án, và nó minh họa tốt khái niệm chung về một cấu trúc.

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

When a concrete analogy to the system emerges that captures the imagination of team members and seems to lead thinking in a useful direction, adopt it as a large-scale structure. Organize the design around this metaphor and absorb it into the UBIQUITOUS LANGUAGE. The SYSTEM METAPHOR should both facilitate communication about the system and guide development of it. This increases consistency in different parts of the system, potentially even across different BOUNDED CONTEXTS. But because all metaphors are inexact, continually reexamine the metaphor for overextension or inaptness, and be ready to drop it if it gets in the way.

</template>
<template #vi>

Khi một sự tương tự cụ thể với hệ thống xuất hiện, nắm bắt được trí tưởng tượng của các thành viên nhóm và có vẻ dẫn suy nghĩ theo một hướng hữu ích, hãy áp dụng nó như một cấu trúc quy mô lớn. Tổ chức thiết kế xung quanh ẩn dụ này và hấp thu nó vào NGÔN NGỮ CHUNG. ẨN DỤ HỆ THỐNG vừa phải thuận tiện cho việc giao tiếp về hệ thống vừa hướng dẫn việc phát triển nó. Điều này tăng tính nhất quán trong các phần khác nhau của hệ thống, thậm chí có thể trên nhiều BOUNDED CONTEXT khác nhau. Nhưng vì mọi ẩn dụ đều không chính xác, hãy liên tục xem xét lại ẩn dụ để phát hiện sự mở rộng quá mức hoặc không phù hợp, và sẵn sàng bỏ nó nếu nó cản trở.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<BiHeading anchor="system-metaphor-s1" en="The &quot;Naive Metaphor&quot; and Why We Don't Need It" vi="The &quot;Naive Metaphor&quot; and Why We Don't Need It" />

<Parallel>
<template #en>

Because a useful metaphor doesn't present itself on most projects, some in the XP community have come to talk of the naive metaphor, by which they mean the domain model itself.

</template>
<template #vi>

Vì một ẩn dụ hữu ích không xuất hiện trên hầu hết các dự án, một số người trong cộng đồng XP đã bắt đầu nói về ẩn dụ ngây thơ — theo đó họ muốn nói đến chính domain model.

</template>
</Parallel>

<Parallel>
<template #en>

One trouble with this term is that a mature domain model is anything but naive. In fact, "payroll processing is like an assembly line"

</template>
<template #vi>

Một vấn đề với thuật ngữ này là một domain model trưởng thành không hề ngây thơ. Thực ra, "xử lý bảng lương giống như một dây chuyền lắp ráp"

</template>
</Parallel>

<Parallel>
<template #en>

is likely a much more naive view than a model that is the product of many iterations of knowledge crunching with domain experts, and that has been proven by being tightly woven into the implementation of a working application.

</template>
<template #vi>

có lẽ là một cái nhìn ngây thơ hơn nhiều so với một model là sản phẩm của nhiều vòng lặp nghiền ngẫm kiến thức với các chuyên gia miền, và đã được chứng minh bằng cách được dệt chặt vào việc triển khai một ứng dụng đang hoạt động.

</template>
</Parallel>

<Parallel>
<template #en>

The term naive metaphor should be retired.

</template>
<template #vi>

Thuật ngữ ẩn dụ ngây thơ nên được cho nghỉ hưu.

</template>
</Parallel>

<Parallel>
<template #en>

SYSTEM METAPHORS are not useful on all projects. Large-scale structure in general is not essential. In the 12 practices of Extreme Programming, the role of a SYSTEM METAPHOR could be fulfilled by a UBIQUITOUS LANGUAGE. Projects should augment that LANGUAGE with SYSTEM METAPHORS or other large-scale structures when they find one that fits well.

</template>
<template #vi>

ẨN DỤ HỆ THỐNG không hữu ích với mọi dự án. Cấu trúc quy mô lớn nói chung không phải là thiết yếu. Trong 12 thực hành của Extreme Programming, vai trò của một ẨN DỤ HỆ THỐNG có thể được đảm nhận bởi một NGÔN NGỮ CHUNG. Các dự án nên bổ sung NGÔN NGỮ đó bằng ẨN DỤ HỆ THỐNG hoặc các cấu trúc quy mô lớn khác khi tìm được một cái phù hợp tốt.

</template>
</Parallel>

