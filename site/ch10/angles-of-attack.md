---
title: "Angles of Attack"
description: "Các hướng khai triển"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế khai báo</span><span class=\"nav-en\">Declarative Design</span></span>"
  link: "/ch10/declarative-design"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tích hợp các pattern: bài toán chia cổ phần</span><span class=\"nav-en\">Integrating the Patterns: Shares Math</span></span>"
  link: "/ch10/integrating-the-patterns-shares-math"
---

<BiHeading anchor="angles-of-attack" en="Angles of Attack" vi="Các hướng khai triển" />

<Parallel>
<template #en>

This chapter has presented a raft of techniques to clarify the intent of code, to make the consequences of using it transparent, and to decouple model elements. Even so, this kind of design is difficult. You can't just look at an enormous system and say, "Let's make this supple." You have to choose targets. Here are a couple of broad approaches, followed by an extended example showing how the patterns are fit together and used to take on a bigger design.

</template>
<template #vi>

Chương này đã trình bày cả một bè kỹ thuật làm rõ ý đồ của code, làm minh bạch hệ quả của việc dùng nó, và tách rời các phần tử model. Dù vậy, loại thiết kế này khó. Bạn không thể nhìn vào một hệ thống khổng lồ rồi nói: "Hãy làm nó mềm dẻo." Bạn phải chọn mục tiêu. Dưới đây là vài hướng tiếp cận rộng, theo sau là một ví dụ mở rộng cho thấy các pattern được ghép lại với nhau và dùng để gánh một thiết kế lớn hơn.

</template>
</Parallel>

<BiHeading anchor="angles-of-attack-s1" en="Carve Off Subdomains" vi="Tách dần các subdomain" />

<Parallel>
<template #en>

You just can't tackle the whole design at once. Pick away at it. Some aspects of the system will suggest approaches to you, and they can be factored out and worked over. You may see a part of the model that can be viewed as specialized math; separate that. Your application enforces complex rules restricting state changes; pull this out into a separate model or simple framework that lets you declare the rules. With each such step, not only is the new module clean, but also the part left behind is smaller and clearer. Part of what's left is written in a declarative style, a declaration in terms of the special math or validation framework, or whatever form the subdomain takes.

</template>
<template #vi>

Bạn không thể xử lý toàn bộ thiết kế một lần. Hãy gặm dần nó. Một số khía cạnh của hệ thống sẽ gợi cho bạn hướng đi, và chúng có thể được tách ra mài giũa. Bạn có thể thấy một phần model có thể được nhìn như toán chuyên ngành; hãy tách riêng nó. Ứng dụng của bạn cưỡng chế các quy tắc phức tạp hạn chế thay đổi trạng thái; hãy kéo phần đó ra thành một model riêng hoặc một framework đơn giản cho phép khai báo các quy tắc. Với mỗi bước như thế, không chỉ module mới sạch, phần để lại cũng nhỏ hơn và rõ hơn. Một phần phần để lại được viết theo phong cách khai báo — một phần tuyên ngôn bằng chính toán chuyên ngành hay framework kiểm tra ấy, hay bất kể hình thức subdomain đang lấy.

</template>
</Parallel>

<Parallel>
<template #en>

It is more useful to make a big impact on one area, making a part of the design really supple, than to spread your efforts thin. Chapter 15 discusses in more depth how to choose and manage subdomains.

</template>
<template #vi>

Tạo ảnh hưởng lớn ở một vùng, làm một phần thiết kế thực sự mềm dẻo, có ích hơn là dàn mỏng công sức. Chương 15 bàn sâu hơn về cách chọn và quản lý các subdomain.

</template>
</Parallel>

<BiHeading anchor="angles-of-attack-s2" en="Draw on Established Formalisms, When You Can" vi="Khai thác các hệ hình thức đã lập, khi có thể" />

<Parallel>
<template #en>

Creating a tight conceptual framework from scratch is something you can't do every day. Sometimes you discover and refine one of these over the course of the life of a project. But you can often use and adapt conceptual systems that are long established in your domain or others, some of which have been refined and distilled over centuries. Many business applications involve accounting, for example. Accounting defines a well-developed set of ENTITIES and rules that make for an easy adaptation to a deep model and a supple design.

</template>
<template #vi>

Dựng một khung khái niệm chặt chẽ từ số không phải chuyện ngày nào cũng làm được. Đôi khi bạn khám phá và tinh chế một khung như vậy trong suốt vòng đời một dự án. Nhưng bạn thường có thể dùng và điều chỉnh các hệ thống khái niệm đã lập nền từ lâu trong domain của mình hoặc domain khác, một số đã được tinh luyện và chưng cất qua nhiều thế kỷ. Chẳng hạn, nhiều ứng dụng nghiệp vụ liên quan đến kế toán. Kế toán định nghĩa một tập ENTITY và quy tắc phát triển tốt, khiến việc thích nghi sang một model sâu và một thiết kế mềm dẻo trở nên dễ dàng.

</template>
</Parallel>

<Parallel>
<template #en>

There are many such formalized conceptual frameworks, but my personal favorite is math. It is surprising how useful it can be to pull out some twist on basic arithmetic. Many domains include math somewhere. Look for it. Dig it out. Specialized math is clean, combinable by clear rules, and people find it easy to understand. One example from my past is "Shares Math," which will end this chapter.

</template>
<template #vi>

Có nhiều khung khái niệm đã hình thức hóa như thế, nhưng món tôi ưa nhất là toán. Thật ngạc nhiên khi trích ra một biến thể của số học cơ bản lại hữu dụng đến vậy. Nhiều domain có toán ở một chỗ nào đó. Hãy tìm nó. Hãy đào nó lên. Toán chuyên ngành sạch, kết hợp được theo các quy tắc rõ ràng, và mọi người thấy nó dễ hiểu. Một ví dụ từ quá khứ của tôi là "Shares Math" — thứ sẽ khép lại chương này.

</template>
</Parallel>

<Parallel>
<template #en>

**Figure 10.16**

</template>
<template #vi>

**Hình 10.16**

</template>
</Parallel>

<BiHeading anchor="angles-of-attack-s3" en="Example" vi="Ví dụ" />

