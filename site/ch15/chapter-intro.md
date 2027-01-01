---
title: "Chapter 15: Distillation"
description: "Chương 15: Chưng cất mô hình (distillation)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các bước chuyển đổi</span><span class=\"nav-en\">Transformations</span></span>"
  link: "/ch14/transformations"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Core Domain — lõi của miền</span><span class=\"nav-en\">CORE DOMAIN</span></span>"
  link: "/ch15/core-domain"
---

<BiHeading :level="1" anchor="ch15-title" en="Chapter 15: Distillation" vi="Chương 15: Chưng cất mô hình (distillation)" />

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

*(công thức — chưa giải mã được)*

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

*(công thức — chưa giải mã được)*

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

*(công thức — chưa giải mã được)*

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

*(công thức — chưa giải mã được)*

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

*(công thức — chưa giải mã được)*

</template>
</Parallel>

<Parallel>
<template #en>

-James Clerk Maxwell, A Treatise on Electricity and Magnetism, 1873

</template>
<template #vi>

—James Clerk Maxwell, *A Treatise on Electricity and Magnetism*, 1873

</template>
</Parallel>

<Parallel>
<template #en>

These four equations, along with the definitions of their terms and the body of mathematics they rest on, express the entirety of classical nineteenth-century electromagnetism.

</template>
<template #vi>

Bốn phương trình này, cùng với định nghĩa các số hạng và toàn bộ nền tảng toán học làm cơ sở cho chúng, diễn đạt trọn vẹn nền điện từ học cổ điển của thế kỷ XIX.

</template>
</Parallel>

<Parallel>
<template #en>

How do you focus on your central problem and keep from drowning in a sea of side issues? A LAYERED ARCHITECTURE separates domain concepts from the technical logic that makes a computer system run, but in a large system, even the isolated domain may be unmanageably complex.

</template>
<template #vi>

Làm thế nào để tập trung vào vấn đề cốt lõi mà không bị nhấn chìm trong biển của những vấn đề phụ? Kiến trúc phân lớp (LAYERED ARCHITECTURE) tách các khái niệm miền ra khỏi logic kỹ thuật vận hành hệ thống máy tính, nhưng trong một hệ thống lớn, ngay cả phần miền đã được cô lập cũng có thể quá phức tạp để quản lý.

</template>
</Parallel>

<Parallel>
<template #en>

Distillation is the process of separating the components of a mixture to extract the essence in a form that makes it more valuable and useful. A model is a distillation of knowledge. With every refactoring to deeper insight, we abstract some crucial aspect of domain knowledge and priorities. Now, stepping back for a strategic view, this chapter looks at ways to distinguish broad swaths of the model and distill the domain model as a whole.

</template>
<template #vi>

Chưng cất là quá trình tách các thành phần của một hỗn hợp để chiết xuất tinh chất theo cách làm cho nó có giá trị và hữu ích hơn. Mô hình là sự chưng cất tri thức. Qua mỗi lần tái cấu trúc hướng đến hiểu biết sâu hơn, chúng ta trừu tượng hóa một khía cạnh then chốt nào đó của tri thức miền và các ưu tiên. Bây giờ, lùi lại để nhìn từ góc độ chiến lược, chương này xem xét các cách phân biệt những vùng rộng lớn của mô hình và chưng cất toàn bộ mô hình miền.

</template>
</Parallel>

<Parallel>
<template #en>

As with many chemical distillations, the separated by-products are themselves made more valuable by the distillation process (as GENERIC SUBDOMAINS and COHERENT MECHANISMS), but the effort is motivated by the desire to extract that one particularly valuable part, the part that distinguishes our software and makes it worth building: the "CORE DOMAIN."

</template>
<template #vi>

Cũng như trong nhiều quá trình chưng cất hóa học, các sản phẩm phụ được tách ra cũng trở nên có giá trị hơn nhờ quá trình chưng cất (dưới dạng Generic Subdomain và Cohesive Mechanism), nhưng động lực thực sự là mong muốn chiết xuất ra phần đặc biệt có giá trị đó—phần tạo nên sự khác biệt cho phần mềm của chúng ta và làm cho nó xứng đáng được xây dựng: *Core Domain*.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="15.1">Figure 15.1</FigRef> A navigation map for strategic distillation

</template>
<template #vi>

<FigRef figs="15.1">Hình 15.1</FigRef> Bản đồ định hướng cho quá trình chưng cất chiến lược

</template>
</Parallel>

<Parallel>
<template #en>

Strategic distillation of a domain model does all of the following:

</template>
<template #vi>

Chưng cất chiến lược một mô hình miền thực hiện tất cả những điều sau:

</template>
</Parallel>

<Parallel>
<template #en>

1. Aids all team members in grasping the overall design of the system and how it fits together
2. Facilitates communication by identifying a core model of manageable size to enter the UBIQUITOUS LANGUAGE
3. Guides refactoring
4. Focuses work on areas of the model with the most value
5. Guides outsourcing, use of off-the-shelf components, and decisions about assignments

</template>
<template #vi>

1. Giúp mọi thành viên nhóm nắm bắt được thiết kế tổng thể của hệ thống và cách các phần kết hợp với nhau
2. Tạo thuận lợi cho giao tiếp bằng cách xác định một mô hình lõi có kích thước dễ quản lý để đưa vào UBIQUITOUS LANGUAGE
3. Định hướng việc tái cấu trúc
4. Tập trung công việc vào các vùng của mô hình có giá trị cao nhất
5. Định hướng việc thuê ngoài, sử dụng các giải pháp có sẵn, và các quyết định phân công công việc

</template>
</Parallel>

<Parallel>
<template #en>

This chapter lays out a systematic approach to strategic distillation of the CORE DOMAIN, and it explains how to effectively share a view of it within the team and provides the language to talk about what we are doing.

</template>
<template #vi>

Chương này trình bày một cách tiếp cận có hệ thống để chưng cất chiến lược Core Domain, giải thích cách chia sẻ hiệu quả cái nhìn về nó trong nội bộ nhóm, và cung cấp ngôn ngữ để nói về những gì chúng ta đang làm.

</template>
</Parallel>

<figure id="fig-15-1" data-figs="15.1">
  <img src="/figs/ch15/fig-15-1.png" alt="Fig. 15.1" />
  <figcaption><strong>Fig. 15.1</strong> A navigation map for strategic distillation<br><strong>Hình 15.1</strong> Một bản đồ dẫn đường cho việc chưng cất chiến lược</figcaption>
</figure>

<Parallel>
<template #en>

Like a gardener pruning a tree, clearing the way for the growth of the main branches, we are going to apply a suite of techniques to hew away distractions in the model and focus our attention on the part that matters most . . . .

</template>
<template #vi>

Như người làm vườn tỉa cành để tạo đường cho những cành chính phát triển, chúng ta sẽ áp dụng một bộ kỹ thuật để dọn sạch những yếu tố gây nhiễu trong mô hình và tập trung sự chú ý vào phần quan trọng nhất . . .

</template>
</Parallel>

