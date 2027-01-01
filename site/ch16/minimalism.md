---
title: "Minimalism"
description: "Chủ nghĩa tối giản"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Cấu trúc nên chặt chẽ đến đâu?</span><span class=\"nav-en\">How Restrictive Should a Structure Be?</span></span>"
  link: "/ch16/how-restrictive-should-a-structure-be"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 17: Ghép chiến lược thành một tổng thể</span><span class=\"nav-en\">Chapter 17: Bringing the Strategy Together</span></span>"
  link: "/ch17/chapter-intro"
---

<BiHeading anchor="minimalism" en="Minimalism" vi="Chủ nghĩa tối giản" />

<Parallel>
<template #en>

One key to keeping the cost down is to keep the structure simple and lightweight. Don't attempt to be comprehensive. Just address the most serious concerns and leave the rest to be handled on a case-by-case basis.

</template>
<template #vi>

Một chìa khóa để giữ chi phí thấp là giữ cho cấu trúc đơn giản và nhẹ nhàng. Đừng cố gắng toàn diện. Chỉ giải quyết những lo ngại nghiêm trọng nhất và để phần còn lại được xử lý theo từng trường hợp.

</template>
</Parallel>

<Parallel>
<template #en>

Early on, it can be helpful to choose a loose structure, such as a SYSTEM METAPHOR or a couple of RESPONSIBILITY LAYERS. A minimal, loose structure can nonetheless provide lightweight guidelines that will help prevent chaos.

</template>
<template #vi>

Ngay từ đầu, sẽ hữu ích khi chọn một cấu trúc lỏng lẻo, như ẨN DỤ HỆ THỐNG hoặc một vài CÁC LỚP TRÁCH NHIỆM. Một cấu trúc tối giản, lỏng lẻo vẫn có thể cung cấp các hướng dẫn nhẹ nhàng giúp ngăn chặn tình trạng hỗn loạn.

</template>
</Parallel>

<BiHeading anchor="minimalism-s1" en="Communication and Self-Discipline" vi="Communication and Self-Discipline" />

<Parallel>
<template #en>

The entire team must follow the structure in new development and refactoring. To do this, the structure must be understood by the entire team. The terminology and relationships must enter the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Toàn bộ nhóm phải tuân theo cấu trúc trong phát triển mới và tái cấu trúc. Để làm điều này, cấu trúc phải được toàn nhóm hiểu rõ. Thuật ngữ và các quan hệ phải đi vào NGÔN NGỮ CHUNG.

</template>
</Parallel>

<Parallel>
<template #en>

Large-scale structure can provide a vocabulary for the project to deal with the system broadly, and for different people independently to make harmonious decisions. But because most large-scale structures are loose conceptual guidelines, the teams must exercise self-discipline.

</template>
<template #vi>

Cấu trúc quy mô lớn có thể cung cấp một từ vựng cho dự án để giải quyết hệ thống một cách rộng lớn, và cho phép những người khác nhau độc lập đưa ra các quyết định hài hòa. Nhưng vì hầu hết các cấu trúc quy mô lớn đều là các hướng dẫn khái niệm lỏng lẻo, các nhóm phải tự kỷ luật.

</template>
</Parallel>

<Parallel>
<template #en>

Without consistent adherence by the many people involved, structures have a tendency to decay. The relationship of the structure to detailed parts of the model or implementation is not usually explicit in the code, and functional tests do not rely on the structure. Plus, the structure tends to be abstract, so that consistency of application can be difficult to maintain across a large team (or multiple teams).

</template>
<template #vi>

Nếu không có sự tuân thủ nhất quán của nhiều người liên quan, các cấu trúc có xu hướng xuống cấp. Mối quan hệ của cấu trúc với các phần chi tiết của model hoặc triển khai thường không rõ ràng trong code, và các bài kiểm tra chức năng không dựa vào cấu trúc. Hơn nữa, cấu trúc có xu hướng trừu tượng, khiến việc duy trì tính nhất quán của ứng dụng trở nên khó khăn trên một nhóm lớn (hoặc nhiều nhóm).

</template>
</Parallel>

<Parallel>
<template #en>

The kinds of conversations that take place on most teams are not enough to maintain a consistent large-scale structure in a system. It is critical to incorporate it into the UBIQUITOUS LANGUAGE of the project, and for everyone to exercise that language relentlessly.

</template>
<template #vi>

Các cuộc trò chuyện diễn ra trong hầu hết các nhóm không đủ để duy trì một cấu trúc quy mô lớn nhất quán trong một hệ thống. Điều quan trọng là phải tích hợp nó vào NGÔN NGỮ CHUNG của dự án, và để mọi người sử dụng ngôn ngữ đó không ngừng.

</template>
</Parallel>

<BiHeading anchor="minimalism-s2" en="Restructuring Yields Supple Design" vi="Restructuring Yields Supple Design" />

<Parallel>
<template #en>

Second, any change to the structure may lead to a lot of refactoring. The structure is evolving as system complexity increases and understanding deepens. Each time the structure changes, the entire system has to be changed to adhere to the new order. Obviously that is a lot of work.

</template>
<template #vi>

Thứ hai, bất kỳ thay đổi nào với cấu trúc cũng có thể dẫn đến rất nhiều việc tái cấu trúc. Cấu trúc đang phát triển khi độ phức tạp của hệ thống tăng lên và hiểu biết ngày càng sâu hơn. Mỗi khi cấu trúc thay đổi, toàn bộ hệ thống phải được thay đổi để tuân theo trật tự mới. Rõ ràng đó là rất nhiều việc.

</template>
</Parallel>

<Parallel>
<template #en>

This isn't quite as bad as it sounds. I've observed that a design with a large-scale structure is usually much easier to transform than one without. This seems to be true even when changing from one kind of structure to another, say from METAPHOR to LAYERS. I can't entirely explain this. Part of the answer is that it is easier to rearrange something when you can understand its current arrangement, and the preexisting structure makes that easier. Partly it is that the discipline that it took to maintain the earlier structure permeates all aspects of the system. But there is something more, I think, because it is even easier to change a system that has had two previous structures.

</template>
<template #vi>

Điều này không tệ như nghe có vẻ. Tôi đã quan sát thấy rằng một thiết kế có cấu trúc quy mô lớn thường dễ biến đổi hơn nhiều so với một thiết kế không có. Điều này có vẻ đúng ngay cả khi thay đổi từ loại cấu trúc này sang loại khác, chẳng hạn từ ẨN DỤ sang CÁC LỚP. Tôi không thể giải thích hoàn toàn điều này. Một phần là vì dễ sắp xếp lại thứ gì đó hơn khi bạn có thể hiểu cách sắp xếp hiện tại của nó, và cấu trúc đã có trước làm điều đó dễ hơn. Một phần là kỷ luật cần thiết để duy trì cấu trúc trước đó thấm vào mọi khía cạnh của hệ thống. Nhưng còn có điều gì đó hơn thế nữa, tôi nghĩ, vì thậm chí còn dễ hơn để thay đổi một hệ thống đã có hai cấu trúc trước đó.

</template>
</Parallel>

<Parallel>
<template #en>

A new leather jacket is stiff and uncomfortable, but after the first day of wear the elbows have flexed a few times and are becoming easier to bend. After a few more wearings, the shoulders have loosened up, and the jacket is easier to put on. After months of wear, the leather becomes supple and is comfortable and easy to move in. So it seems to be with models that are transformed repeatedly with sound transformations. Ever-increasing knowledge is embedded into them and the principal axes of change have been identified and made flexible, while stable aspects have been simplified. The broader CONCEPTUAL CONTOURS of the underlying domain are emerging in the model structure.

</template>
<template #vi>

Một chiếc áo khoác da mới cứng và không thoải mái, nhưng sau ngày đầu tiên mặc, các khuỷu tay đã uốn vài lần và bắt đầu dễ gập hơn. Sau vài lần mặc nữa, vai đã nới lỏng ra, và áo khoác dễ mặc hơn. Sau nhiều tháng mặc, da trở nên mềm mại và thoải mái, dễ cử động hơn. Dường như với các model được biến đổi nhiều lần bằng các phép biến đổi lành mạnh cũng vậy. Ngày càng nhiều kiến thức được nhúng vào chúng và các trục thay đổi chính đã được xác định và làm linh hoạt, trong khi các khía cạnh ổn định đã được đơn giản hóa. Các ĐƯỜNG NÉT KHÁI NIỆM rộng hơn của miền cơ sở đang xuất hiện trong cấu trúc model.

</template>
</Parallel>

<BiHeading anchor="minimalism-s3" en="Distillation Lightens the Load" vi="Distillation Lightens the Load" />

<Parallel>
<template #en>

Another crucial force that should be applied to the model is continuous distillation. This reduces the difficulty of changing the structure in various ways. First, by removing mechanisms, GENERIC SUBDOMAINS, and other support structure from the CORE DOMAIN, there may simply be less to restructure.

</template>
<template #vi>

Một lực lượng quan trọng khác nên được áp dụng cho model là việc chưng cất liên tục. Điều này giảm bớt khó khăn trong việc thay đổi cấu trúc theo nhiều cách. Đầu tiên, bằng cách loại bỏ các cơ chế, GENERIC SUBDOMAIN và các cấu trúc hỗ trợ khác khỏi CORE DOMAIN, có thể đơn giản là ít thứ cần tái cấu trúc hơn.

</template>
</Parallel>

<Parallel>
<template #en>

If possible, these supporting elements should be defined to fit into the large-scale structure in a simple way. For example, in a system of RESPONSIBILITY LAYERS, a GENERIC SUBDOMAIN could be defined in such a way that it would fit within a single layer. With PLUGGABLE COMPONENTS, a GENERIC SUBDOMAIN could be owned entirely by a single component, or it could be a SHARED KERNEL among a set of related components. These supporting elements may have to be refactored to find their place in the structure; but they move independently of the CORE DOMAIN, and tend to be more narrowly focused, which makes it easier. And ultimately they are less critical, so refinement matters less.

</template>
<template #vi>

Nếu có thể, các phần tử hỗ trợ này nên được định nghĩa để phù hợp với cấu trúc quy mô lớn theo cách đơn giản. Ví dụ, trong một hệ thống CÁC LỚP TRÁCH NHIỆM, một GENERIC SUBDOMAIN có thể được định nghĩa sao cho nó nằm gọn trong một lớp duy nhất. Với CÁC THÀNH PHẦN CẮM ĐƯỢC, một GENERIC SUBDOMAIN có thể được sở hữu hoàn toàn bởi một component duy nhất, hoặc nó có thể là một SHARED KERNEL giữa một tập các component liên quan. Các phần tử hỗ trợ này có thể phải được tái cấu trúc để tìm vị trí của chúng trong cấu trúc; nhưng chúng di chuyển độc lập với CORE DOMAIN và có xu hướng tập trung hẹp hơn, làm cho nó dễ dàng hơn. Và cuối cùng chúng kém quan trọng hơn, vì vậy việc tinh chỉnh ít quan trọng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

The principles of distillation and refactoring toward deeper insight apply even to the large-scale structure itself. For example, the layers may initially be chosen based on a superficial understanding of the domain; they are gradually replaced with deeper abstractions that express the fundamental responsibilities of the system. This sharpedged clarity lets people see deep into the design, which is the goal. It is also part of the means, as it makes manipulation of the system on a large scale easier and safer.

</template>
<template #vi>

Các nguyên tắc chưng cất và tái cấu trúc hướng đến hiểu biết sâu hơn áp dụng ngay cả với bản thân cấu trúc quy mô lớn. Ví dụ, các lớp ban đầu có thể được chọn dựa trên sự hiểu biết bề mặt về miền bài toán; chúng dần được thay thế bởi các trừu tượng sâu hơn thể hiện các trách nhiệm cơ bản của hệ thống. Sự rõ nét sắc bén này cho phép mọi người nhìn sâu vào thiết kế, đó là mục tiêu. Nó cũng là một phần của phương tiện, khi nó làm cho việc thao tác hệ thống ở quy mô lớn dễ dàng và an toàn hơn.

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

