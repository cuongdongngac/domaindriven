---
title: "Continuous Learning"
description: "Học tập liên tục"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chắt lọc tri thức</span><span class=\"nav-en\">Knowledge Crunching</span></span>"
  link: "/ch01/knowledge-crunching"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế giàu tri thức</span><span class=\"nav-en\">Knowledge-Rich Design</span></span>"
  link: "/ch01/knowledge-rich-design"
---

<BiHeading anchor="continuous-learning" en="Continuous Learning" vi="Học tập liên tục" />

<Parallel>
<template #en>

When we set out to write software, we never know enough. Knowledge on the project is fragmented, scattered among many people and documents, and it's mixed with other information so that we don't even know which bits of knowledge we really need. Domains that seem less technically daunting can be deceiving: we don't realize how much we don't know. This ignorance leads us to make false assumptions.

</template>
<template #vi>

Khi bắt tay viết phần mềm, chúng ta chưa bao giờ biết đủ. Tri thức trong dự án nằm phân mảnh, rải rác giữa nhiều người và nhiều tài liệu, lại trộn lẫn thông tin khác đến mức ta không biết nổi mình thực sự cần những mẩu tri thức nào. Domain nghe có vẻ ít đáng ngại về kỹ thuật có thể đánh lừa: ta không nhận ra mình không biết nhiều đến thế. Chính sự thiếu hiểu biết ấy dẫn ta tới những giả định sai.

</template>
</Parallel>

<Parallel>
<template #en>

Meanwhile, all projects leak knowledge. People who have learned something move on. Reorganization scatters the team, and the knowledge is fragmented again. Crucial subsystems are outsourced in such a way that code is delivered but knowledge isn't. And with typical design approaches, the code and documents don't express this hard-earned knowledge in a usable form, so when the oral tradition is interrupted for any reason, the knowledge is lost.

</template>
<template #vi>

Trong lúc đó, mọi dự án đều rò rỉ tri thức. Người đã học được điều gì đó rồi chuyển đi. Tổ chức lại làm tan đội ngũ, và tri thức lại phân mảnh. Những subsystem then chốt bị thuê ngoài theo cách có bàn giao code nhưng không bàn giao tri thức. Và với các cách thiết kế thông thường, code lẫn tài liệu đều không diễn đạt khoản tri thức khó nhọc ấy trong hình thức dùng được, nên truyền thống truyền miệng cứ gián đoạn vì bất kỳ lý do nào là tri thức mất.

</template>
</Parallel>

<Parallel>
<template #en>

Highly productive teams grow their knowledge consciously, practicing continuous learning (Kerievsky 2003). For developers, this means improving technical knowledge, along with general domainmodeling skills (such as those in this book). But it also includes serious learning about the specific domain they are working in.

</template>
<template #vi>

Những đội có năng suất cao nuôi tri thức một cách tự giác, hành học tập liên tục (Kerievsky 2003). Với lập trình viên, điều đó nghĩa là cải thiện tri thức kỹ thuật, cùng các kỹ năng mô hình hóa domain mang tính tổng quát (như những kỹ năng trong sách này). Nhưng nó còn bao gồm việc học nghiêm túc về chính domain cụ thể nơi họ đang làm.

</template>
</Parallel>

<Parallel>
<template #en>

These self-educated team members form a stable core of people to focus on the development tasks that involve the most critical areas. (For more on this, see Chapter 15.) The accumulated knowledge in the minds of this core team makes them more effective knowledge crunchers.

</template>
<template #vi>

Nhóm thành viên tự học này tạo thành một hạt nhân vững gồm những người gánh các việc phát triển đụng chạm những vùng trọng yếu nhất. (Xem Chương 15 để đọc thêm.) Kho tri thức tích lũy trong đầu đội hạt nhân ấy khiến họ trở thành những người nghiền tri thức hiệu quả hơn.

</template>
</Parallel>

<Parallel>
<template #en>

At this point, stop and ask yourself a question. Did you learn something about the PCB design process? Although this example has been a superficial treatment of that domain, there should be some learning when a domain model is discussed. I learned an enormous amount. I did not learn how to be a PCB engineer. That was not the goal. I learned to talk to PCB experts, understand the major concepts relevant to the application, and sanity-check what we were building.

</template>
<template #vi>

Đến đây, hãy dừng lại và tự hỏi một câu. Bạn có học được gì về tiến trình thiết kế PCB không? Dù ví dụ này chỉ là một cách xử lý rất mặt nổi của domain ấy, khi một domain model được bàn đến thì vẫn phải có chút học vấn. Tôi học được rất nhiều. Tôi không học cách làm kỹ sư PCB. Đó không phải mục tiêu. Tôi học được cách nói chuyện với chuyên gia PCB, hiểu những khái niệm chính liên quan tới application, và tự kiểm tra đầu óc xem thứ mình đang xây có còn hợp lý không.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, our team eventually discovered that the probe simulation was a low priority for development, and the feature was eventually dropped altogether. With it went the parts of the model that captured understanding of pushing signals through components and counting hops. The core of the application turned out to lie elsewhere, and the model changed to bring those aspects onto center stage. The domain experts had learned more and had clarified the goal of the application. (Chapter 15 discusses these issues in depth.)

</template>
<template #vi>

Thực ra, sau cùng đội chúng tôi phát hiện probe simulation chỉ là ưu tiên thấp cho việc phát triển, và tính năng này cuối cùng bị gỡ hẳn. Đi cùng nó là những phần của model từng chụp giữ sự hiểu về việc đẩy tín hiệu qua linh kiện và đếm bước nhảy. Lõi của application hóa ra nằm chỗ khác, và model thay đổi để đưa những phương diện ấy lên sân khấu trung tâm. Các chuyên gia domain đã học thêm và làm rõ hơn mục tiêu của application. (Chương 15 bàn sâu những vấn đề này.)

</template>
</Parallel>

<Parallel>
<template #en>

Even so, the early work was essential. Key model elements were retained, but more important, that work set in motion the process of knowledge crunching that made all subsequent work effective: the knowledge gained by team members, developers, and domain experts alike; the beginnings of a shared language; and the closing of a feedback loop through implementation. A voyage of discovery has to start somewhere.

</template>
<template #vi>

Dù vậy, phần việc ban đầu vẫn là thiết yếu. Vài phần tử model then chốt được giữ lại, nhưng quan trọng hơn, chính phần việc ấy đã khởi động tiến trình chắt lọc tri thức khiến mọi công việc sau đó hiệu quả: tri thức thu được bởi thành viên đội, lập trình viên lẫn chuyên gia domain; những mầm đầu của một ngôn ngữ dùng chung; và việc khép kín vòng phản hồi xuyên qua phần cài đặt. Một chuyến hành trình khám phá bao giờ cũng phải xuất phát từ đâu đó.

</template>
</Parallel>
