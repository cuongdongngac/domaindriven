---
title: "Chapter 10: Supple Design"
description: "Chương 10: Thiết kế mềm dẻo (supple design)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Áp dụng và cài đặt Specification</span><span class=\"nav-en\">Applying and Implementing SPECIFICATION</span></span>"
  link: "/ch09/applying-and-implementing-specification"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giao diện bộc lộ ý định</span><span class=\"nav-en\">INTENTION-REVEALING INTERFACES</span></span>"
  link: "/ch10/intention-revealing-interfaces"
---

<BiHeading :level="1" anchor="ch10-title" en="Chapter 10: Supple Design" vi="Chương 10: Thiết kế mềm dẻo (supple design)" />

<img class="fig-inline" src="/figs/ch10/misc-042.png" alt="illustration" />

<Parallel>
<template #en>

The ultimate purpose of software is to serve users. But first, that same software has to serve developers. This is especially true in a process that emphasizes refactoring. As a program evolves, developers will rearrange and rewrite every part. They will integrate the domain objects into the application and with new domain objects. Even years later, maintenance programmers will be changing and extending the code. People have to work with this stuff. But will they want to?

</template>
<template #vi>

Mục đích cuối cùng của phần mềm là phục vụ người dùng. Nhưng trước hết, chính phần mềm đó phải phục vụ được các lập trình viên. Điều này đặc biệt đúng trong một quy trình đề cao việc tái cấu trúc. Khi một chương trình phát triển, các lập trình viên sẽ sắp xếp lại và viết lại từng phần. Họ sẽ tích hợp các domain object vào ứng dụng và kết hợp với các domain object mới. Thậm chí nhiều năm sau, những lập trình viên bảo trì vẫn sẽ tiếp tục thay đổi và mở rộng mã nguồn. Mọi người đều phải làm việc với những thứ này. Nhưng liệu họ có muốn không?

</template>
</Parallel>

<Parallel>
<template #en>

When software with complex behavior lacks a good design, it becomes hard to refactor or combine elements. Duplication starts to appear as soon as a developer isn't confident of predicting the full implications of a computation. Duplication is forced when design elements are monolithic, so that the parts cannot be recombined. Classes and methods can be broken down for better reuse, but it gets hard to keep track of what all the little parts do. When software doesn't have a clean design, developers dread even looking at the existing mess, much less making a change that could aggravate the tangle or break something through an unforeseen dependency. In any but the smallest systems, this fragility places a ceiling on the richness of behavior it is feasible to build. It stops refactoring and iterative refinement.

</template>
<template #vi>

Khi phần mềm có hành vi phức tạp mà lại thiếu một thiết kế tốt, việc tái cấu trúc hay kết hợp các thành phần trở nên rất khó khăn. Sự trùng lặp bắt đầu xuất hiện ngay khi một lập trình viên không tự tin dự đoán hết mọi hệ quả của một phép tính. Trùng lặp là điều bắt buộc khi các thành phần thiết kế quá nguyên khối, khiến các bộ phận không thể tái kết hợp. Các lớp và phương thức có thể được tách nhỏ để tái sử dụng tốt hơn, nhưng rồi lại khó theo dõi từng phần nhỏ đó làm gì. Khi phần mềm không có thiết kế gọn gàng, các lập trình viên ngại ngùng ngay cả khi nhìn vào mớ hỗn độn hiện có, chứ chưa nói đến việc thực hiện một thay đổi có thể làm rối tung mọi thứ hoặc phá vỡ điều gì đó qua một sự phụ thuộc chưa lường trước. Ở tất cả các hệ thống trừ những hệ thống nhỏ nhất, sự mong manh này đặt ra một giới hạn trần cho độ phong phú của hành vi mà ta có thể xây dựng. Nó khiến việc tái cấu trúc và tinh chỉnh lặp đi lặp lại bị đình trệ.

</template>
</Parallel>

<Parallel>
<template #en>

To have a project accelerate as development proceeds-rather than get weighed down by its own legacy-demands a design that is a pleasure to work with, inviting to change. A supple design.

</template>
<template #vi>

Để một dự án tăng tốc theo tiến độ phát triển—thay vì bị kéo xuống bởi chính di sản của nó—cần có một thiết kế mà việc làm việc với nó là một niềm vui, một thiết kế chào đón sự thay đổi. Đó là thiết kế mềm dẻo (supple design).

</template>
</Parallel>

<Parallel>
<template #en>

Supple design is the complement to deep modeling. Once you've dug out implicit concepts and made them explicit, you have the raw material. Through the iterative cycle, you hammer that material into a useful shape, cultivating a model that simply and clearly captures the key concerns, and shaping a design that allows a client developer to really put that model to work. Development of the design and code leads to insight that refines model concepts. Round and round-we're back to the iterative cycle and refactoring toward deeper insight. But what kind of design are you trying to arrive at? What kind of experiments should you try along the way? That is what this chapter is about.

</template>
<template #vi>

Thiết kế mềm dẻo là phần bổ sung cho mô hình hóa sâu. Khi bạn đã khai thác được các khái niệm ẩn và làm chúng trở nên tường minh, bạn có nguyên liệu thô. Qua các vòng lặp, bạn nhào nặn nguyên liệu đó thành một hình dạng hữu ích, vun đắp một model nắm bắt các mối quan tâm cốt lõi một cách đơn giản và rõ ràng, đồng thời định hình một thiết kế cho phép lập trình viên phía client thực sự đưa model đó vào hoạt động. Quá trình phát triển thiết kế và mã nguồn dẫn đến những hiểu biết tinh chỉnh các khái niệm của model. Cứ thế xoay vòng—chúng ta trở lại với chu kỳ lặp và tái cấu trúc hướng đến hiểu biết sâu hơn. Nhưng bạn đang cố đạt đến loại thiết kế nào? Những thử nghiệm nào bạn nên thực hiện trên đường đi? Đó là chủ đề của chương này.

</template>
</Parallel>

<Parallel>
<template #en>

A lot of overengineering has been justified in the name of flexibility. But more often than not, excessive layers of abstraction and indirection get in the way. Look at the design of software that really empowers the people who handle it; you will usually see something simple. Simple is not easy. To create elements that can be assembled into elaborate systems and still be understandable, a dedication to MODEL-DRIVEN DESIGN has to be joined with a moderately rigorous design style. It may well require relatively sophisticated design skill to create or to use.

</template>
<template #vi>

Rất nhiều công việc thiết kế thái quá được biện minh bằng danh nghĩa linh hoạt. Nhưng thực tế thường xảy ra là các lớp trừu tượng và gián tiếp dư thừa lại cản trở mọi thứ. Hãy nhìn vào thiết kế của những phần mềm thực sự trao quyền cho người sử dụng nó; bạn thường sẽ thấy một điều gì đó đơn giản. Đơn giản không có nghĩa là dễ làm. Để tạo ra những thành phần có thể lắp ghép thành các hệ thống phức tạp mà vẫn dễ hiểu, sự cam kết với MODEL-DRIVEN DESIGN phải đi kèm với một phong cách thiết kế tương đối nghiêm túc. Điều đó đòi hỏi kỹ năng thiết kế khá thuần thục để tạo ra cũng như để sử dụng.

</template>
</Parallel>

<Parallel>
<template #en>

Developers play two roles, each of which must be served by the design. The same person might well play both roles-even switch back and forth in minutes-but the relationship to the code is different nonetheless. One role is the developer of a client, who weaves the domain objects into the application code or other domain layer code, utilizing capabilities of the design. A supple design reveals a deep underlying model that makes its potential clear. The client developer can flexibly use a minimal set of loosely coupled concepts to express a range of scenarios in the domain. Design elements fit together in a natural way with a result that is predictable, clearly characterized, and robust.

</template>
<template #vi>

Lập trình viên đóng hai vai trò, và thiết kế phải phục vụ cả hai. Cùng một người có thể đảm nhận cả hai vai—thậm chí chuyển qua lại trong vài phút—nhưng mối quan hệ với mã nguồn vẫn khác nhau. Một vai là lập trình viên phía client, người dệt các domain object vào mã ứng dụng hay mã tầng domain khác, tận dụng các khả năng mà thiết kế cung cấp. Một thiết kế mềm dẻo bộc lộ một model nền tảng sâu sắc, làm rõ tiềm năng của nó. Lập trình viên phía client có thể linh hoạt sử dụng một tập tối giản các khái niệm ít phụ thuộc để diễn đạt nhiều tình huống trong domain. Các thành phần thiết kế khớp với nhau một cách tự nhiên, cho kết quả dự đoán được, được mô tả rõ ràng và bền vững.

</template>
</Parallel>

<Parallel>
<template #en>

Equally important, the design must serve the developer working to change it. To be open to change, a design must be easy to understand, revealing that same underlying model that the client developer is drawing on. It must follow the contours of a deep model of the domain, so most changes bend the design at flexible points. The effects of its code must be transparently obvious, so the consequences of a change will be easy to anticipate.

</template>
<template #vi>

Quan trọng không kém, thiết kế phải phục vụ cả lập trình viên đang thực hiện thay đổi. Để mở cửa cho thay đổi, một thiết kế phải dễ hiểu, bộc lộ cùng model nền tảng mà lập trình viên phía client đang dựa vào. Nó phải đi theo các đường bao khái niệm của một model sâu về domain, để hầu hết các thay đổi đều uốn thiết kế tại những điểm linh hoạt. Tác động của mã nguồn phải hiển nhiên và minh bạch, để hậu quả của một thay đổi dễ dàng dự đoán trước.

</template>
</Parallel>

<Parallel>
<template #en>

Early versions of a design are usually stiff. Many never acquire any suppleness in the time frame or budget of the project. I've never seen a large program that had this quality throughout. But when complexity is holding back progress, honing the most crucial, intricate parts to a supple design makes the difference between getting sucked down into legacy maintenance and punching through the complexity ceiling.

</template>
<template #vi>

Những phiên bản ban đầu của một thiết kế thường cứng nhắc. Nhiều thiết kế không bao giờ đạt được sự mềm dẻo trong khung thời gian hay ngân sách của dự án. Tôi chưa bao giờ thấy một chương trình lớn nào có phẩm chất này xuyên suốt. Nhưng khi sự phức tạp kìm hãm tiến độ, việc mài giũa những phần then chốt và rắc rối nhất thành một thiết kế mềm dẻo tạo ra sự khác biệt giữa việc bị cuốn vào bảo trì di sản và chọc thủng trần giới hạn về độ phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

There is no formula for designing software like this, but I have culled a set of patterns that, in my experience, tend to lend suppleness to a design when they fit. These patterns and examples should give a feel for what a supple design is like and the kind of thinking that goes into it.

</template>
<template #vi>

Không có công thức nào để thiết kế phần mềm theo cách này, nhưng qua kinh nghiệm, tôi đã chắt lọc ra một tập hợp các pattern mà khi áp dụng đúng chỗ, chúng có xu hướng mang lại sự mềm dẻo cho thiết kế. Những pattern và ví dụ này sẽ giúp bạn cảm nhận được thiết kế mềm dẻo trông như thế nào và kiểu tư duy đứng sau nó.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-043.png" alt="illustration" />

