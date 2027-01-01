---
title: "Knowledge Crunching"
description: "Chắt lọc tri thức"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thành phần của việc mô hình hóa hiệu quả</span><span class=\"nav-en\">Ingredients of Effective Modeling</span></span>"
  link: "/ch01/ingredients-of-effective-modeling"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Học tập liên tục</span><span class=\"nav-en\">Continuous Learning</span></span>"
  link: "/ch01/continuous-learning"
---

<BiHeading anchor="knowledge-crunching" en="Knowledge Crunching" vi="Chắt lọc tri thức (knowledge crunching)" />

<Parallel>
<template #en>

Financial analysts crunch numbers. They sift through reams of detailed figures, combining and recombining them looking for the underlying meaning, searching for a simple presentation that brings out what is really important-an understanding that can be the basis of a financial decision.

</template>
<template #vi>

Analyst tài chính "nghiền" con số. Họ sàng qua những xấp số liệu chi tiết, ghép rồi tái ghép chúng để tìm ý nghĩa nằm bên dưới, kiếm một cách trình bày giản dị làm lộ ra cái thực sự quan trọng — một sự hiểu biết có thể làm nền cho một quyết định tài chính.

</template>
</Parallel>

<Parallel>
<template #en>

Effective domain modelers are knowledge crunchers. They take a torrent of information and probe for the relevant trickle. They try one organizing idea after another, searching for the simple view that makes sense of the mass. Many models are tried and rejected or transformed. Success comes in an emerging set of abstract concepts that makes sense of all the detail. This distillation is a rigorous expression of the particular knowledge that has been found most relevant.

</template>
<template #vi>

Người mô hình hóa domain hiệu quả là những người nghiền tri thức. Họ nhận một thác thông tin rồi khoan tìm dòng nhỏ liên quan. Họ thử ý tưởng tổ chức này đến ý tưởng kia, tìm kiếm lối nhìn giản dị khiến cả khối lượng ấy trở nên có nghĩa. Nhiều model được thử rồi bị bác bỏ hoặc biến đổi. Thành công đến dưới dạng một bộ khái niệm trừu tượng dần lộ ra, làm nên nghĩa cho toàn bộ chi tiết. Sự chưng cất ấy là một diễn đạt chặt chẽ của chính khoản tri thức được thấy là liên quan nhất.

</template>
</Parallel>

<Parallel>
<template #en>

Knowledge crunching is not a solitary activity. A team of developers and domain experts collaborate, typically led by developers. Together they draw in information and crunch it into a useful form. The raw material comes from the minds of domain experts, from users of existing systems, from the prior experience of the technical team with a related legacy system or another project in the same domain. It comes in the form of documents written for the project or used in the business, and lots and lots of talk. Early versions or prototypes feed experience back into the team and change interpretations.

</template>
<template #vi>

Chắt lọc tri thức không phải hoạt động đơn độc. Một đội gồm lập trình viên và chuyên gia domain cộng tác, thường do lập trình viên dẫn dắt. Cùng nhau họ hút thông tin về và nghiền nó thành hình thức hữu dụng. Nguyên liệu thô đến từ đầu óc chuyên gia domain, từ người dùng các hệ thống sẵn có, từ kinh nghiệm trước đây của đội kỹ thuật với một hệ thống di sản liên quan hoặc một dự án khác trong cùng domain. Nó đến dưới dạng tài liệu viết cho dự án hay dùng trong nghiệp vụ, và rất rất nhiều lời trò chuyện. Các phiên bản sớm hay prototype trải nghiệm về đội và thay đổi cách diễn giải.

</template>
</Parallel>

<Parallel>
<template #en>

In the old waterfall method, the business experts talk to the analysts, and analysts digest and abstract and pass the result along to the programmers, who code the software. This approach fails because it completely lacks feedback. The analysts have full responsibility for creating the model, based only on input from the business experts. They have no opportunity to learn from the programmers or gain experience with early versions of software. Knowledge trickles in one direction, but does not accumulate.

</template>
<template #vi>

Trong phương pháp waterfall cũ, chuyên gia nghiệp vụ nói với analyst, analyst tiêu hóa và trừu tượng hóa rồi chuyền kết quả cho lập trình viên, người viết phần mềm. Cách tiếp cận này thất bại vì hoàn toàn thiếu phản hồi. Analyst ôm trọn trách nhiệm tạo model, chỉ dựa trên đầu vào từ chuyên gia nghiệp vụ. Họ không có cơ hội học từ lập trình viên hay tích lũy trải nghiệm với các phiên bản phần mềm sớm. Tri thức chỉ rịt ra một chiều, chứ không tích lũy.

</template>
</Parallel>

<Parallel>
<template #en>

Other projects use an iterative process, but they fail to build up knowledge because they don't abstract. Developers get the experts to describe a desired feature and then they go build it. They show the experts the result and ask what to do next. If the programmers practice refactoring, they can keep the software clean enough to continue extending it, but if programmers are not interested in the domain, they learn only what the application should do, not the principles behind it. Useful software can be built that way, but the project will never arrive at a point where powerful new features unfold as corollaries of older features.

</template>
<template #vi>

Những dự án khác dùng quy trình lặp, nhưng vẫn không xây dựng nổi tri thức vì họ không trừu tượng hóa. Lập trình viên mời chuyên gia mô tả một tính năng mong muốn rồi đi xây nó. Họ cho chuyên gia xem kết quả và hỏi bước tiếp theo làm gì. Nếu lập trình viên hành refactoring, họ có thể giữ phần mềm đủ sạch để tiếp tục mở rộng, nhưng nếu lập trình viên không mặn mà với domain, họ chỉ học được application nên làm gì, chứ không học được nguyên lý nằm sau nó. Kiểu đó vẫn có thể làm ra phần mềm hữu dụng, nhưng dự án sẽ không bao giờ tới được điểm nơi những tính năng mới mạnh mẽ tự mở ra như hệ quả của các tính năng cũ.

</template>
</Parallel>

<Parallel>
<template #en>

Good programmers will naturally start to abstract and develop a model that can do more work. But when this happens only in a technical setting, without collaboration with domain experts, the concepts are naive. That shallowness of knowledge produces software that does a basic job but lacks a deep connection to the domain expert's way of thinking.

</template>
<template #vi>

Lập trình viên giỏi tất yếu bắt đầu trừu tượng hóa và phát triển một model gánh được nhiều việc hơn. Nhưng khi điều đó chỉ xảy ra trong môi trường kỹ thuật, thiếu cộng tác với chuyên gia domain, các khái niệm sẽ ngây thơ. Chính độ nông của tri thức ấy làm ra phần mềm hoàn thành được việc cơ bản nhưng thiếu kết nối sâu với lối tư duy của chuyên gia domain.

</template>
</Parallel>

<Parallel>
<template #en>

The interaction between team members changes as all members crunch the model together. The constant refinement of the domain model forces the developers to learn the important principles of the business they are assisting, rather than to produce functions mechanically. The domain experts often refine their own understanding by being forced to distill what they know to essentials, and they come to understand the conceptual rigor that software projects require.

</template>
<template #vi>

Tương tác giữa các thành viên thay đổi khi tất cả cùng nghiền model. Việc liên tục tinh chỉnh domain model buộc lập trình viên học những nguyên lý quan trọng của nghiệp vụ mà mình tiếp sức, thay vì sản xuất hàm máy móc. Chuyên gia domain cũng thường tinh chỉnh chính hiểu biết của họ, vì bị ép chưng cất những gì họ biết về phần cốt lõi, và họ dần hiểu được độ chặt chẽ khái niệm mà các dự án phần mềm đòi hỏi.

</template>
</Parallel>

<Parallel>
<template #en>

All this makes the team members more competent knowledge crunchers. They winnow out the extraneous. They recast the model into an ever more useful form. Because analysts and programmers are feeding into it, it is cleanly organized and abstracted, so it can provide leverage for the implementation. Because the domain experts are feeding into it, the model reflects deep knowledge of the business. The abstractions are true business principles.

</template>
<template #vi>

Tất cả điều đó khiến các thành viên trở thành những người nghiền tri thức có năng lực hơn. Họ sảy bỏ phần ngoại lệ. Họ đúc lại model thành hình thức ngày càng hữu dụng. Vì analyst và lập trình viên cùng đổ vào nó, model được tổ chức sạch và trừu tượng hóa rõ, nên trao đòn bẩy cho phần cài đặt. Vì chuyên gia domain cũng đổ vào nó, model phản chiếu tri thức sâu về nghiệp vụ. Các phép trừu tượng ấy là những nguyên lý nghiệp vụ thật.

</template>
</Parallel>

<Parallel>
<template #en>

As the model improves, it becomes a tool for organizing the information that continues to flow through the project. The model focuses requirements analysis. It intimately interacts with programming and design. And in a virtuous cycle, it deepens team members' insight into the domain, letting them see more clearly and leading to further refinement of the model. These models are never perfect; they evolve. They must be practical and useful in making sense of the domain. They must be rigorous enough to make the application simple to implement and understand.

</template>
<template #vi>

Khi model khá lên, nó trở thành công cụ tổ chức dòng thông tin vẫn không ngừng chảy qua dự án. Model lấy trọng tâm cho phân tích yêu cầu. Nó tương tác máu thịt với lập trình và thiết kế. Và trong một vòng tuần hoàn lành mạnh, nó làm sâu thêm ánh nhìn của các thành viên vào domain, giúp họ thấy rõ hơn, dẫn tới tinh chỉnh model tiếp nữa. Những model này chẳng bao giờ hoàn hảo; chúng tiến hóa. Chúng phải thực dụng và hữu dụng khi tháo gỡ nghĩa của domain. Chúng phải đủ chặt để khiến application trở nên đơn giản khi cài đặt và khi hiểu.

</template>
</Parallel>
