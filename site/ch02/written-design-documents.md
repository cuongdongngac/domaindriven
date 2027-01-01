---
title: "Written Design Documents"
description: "Tài liệu thiết kế dạng văn bản"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu và sơ đồ</span><span class=\"nav-en\">Documents and Diagrams</span></span>"
  link: "/ch02/documents-and-diagrams"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Nền móng khả thi (executable bedrock)</span><span class=\"nav-en\">Executable Bedrock</span></span>"
  link: "/ch02/executable-bedrock"
---

<BiHeading anchor="written-design-documents" en="Written Design Documents" vi="Tài liệu thiết kế dạng văn bản" />

<Parallel>
<template #en>

Spoken communication supplements the code's rigor and detail with meaning. But although talking is critical to connecting everyone to the model, a group of any size will probably need the stability and shareability of some written documents. But making written documents that actually help the team produce good software is a challenge.

</template>
<template #vi>

Giao tiếp bằng lời bổ nghĩa cho tính chặt chẽ và chi tiết của code. Nhưng dù nói chuyện then chốt để nối mọi người vào model, một nhóm dù cỡ nào cũng chắc sẽ cần sự ổn định và khả năng chia sẻ của vài tài liệu viết. Nhưng làm ra tài liệu viết thực sự giúp đội sản xuất phần mềm tốt là một thử thách.

</template>
</Parallel>

<Parallel>
<template #en>

Once a document takes on a persistent form, it often loses its connection with the flow of the project. It is left behind by the evolution of the code, or by the evolution of the language of the project.

</template>
<template #vi>

Một khi một tài liệu nhận hình thái bền vững, nó thường mất kết nối với dòng chảy của dự án. Nó bị bỏ lại phía sau bởi sự tiến hóa của code, hoặc bởi sự tiến hóa của ngôn ngữ dự án.

</template>
</Parallel>

<Parallel>
<template #en>

Many approaches can work. A few specific documents will be suggested much later, in Part IV of this book, which address particular needs, but I make no attempt to prescribe a set of documents a project should use. Instead, I will offer two general guidelines for evaluating a document.

</template>
<template #vi>

Nhiều cách tiếp cận đều chạy được. Vài tài liệu cụ thể sẽ được đề xuất muộn hơn nhiều, ở Phần IV của sách, đáp những nhu cầu riêng — nhưng tôi không cố quy định một bộ tài liệu mà dự án nên dùng. Thay vào đó, tôi đưa ra hai nguyên tắc tổng quát để đánh giá một tài liệu.

</template>
</Parallel>

<BiHeading anchor="written-design-documents-s1" en="Documents Should Complement Code and Speech" vi="Tài liệu nên bổ trợ cho code và lời nói" />

<Parallel>
<template #en>

Each Agile process has its own philosophy about documents. Extreme Programming advocates using no extra design documents at all and letting the code speak for itself. Running code doesn't lie, as any other document might. The behavior of running code is unambiguous.

</template>
<template #vi>

Từng quy trình Agile có triết lý riêng về tài liệu. Extreme Programming chủ trương không dùng thêm bất cứ tài liệu thiết kế nào và để code tự lên tiếng. Code đang chạy không biết nói dối, khác với bất kỳ tài liệu nào khác. Hành vi của code chạy là điều không mơ hồ.

</template>
</Parallel>

<Parallel>
<template #en>

Extreme Programming concentrates exclusively on the active elements of a program and executable tests. Even comments added to the code do not affect program behavior, so they always fall out of sync with the active code and its driving model. External documents and diagrams do not affect the behavior of the program, so they fall out of sync. On the other hand, spoken communication and ephemeral diagrams on whiteboards do not linger to create confusion. This dependence on the code as communication medium motivates developers to keep the code clean and transparent.

</template>
<template #vi>

Extreme Programming tập trung độc quyền vào các phần tử hoạt động của chương trình và các kiểm thử chạy được. Ngay cả chú thích thêm vào code cũng không ảnh hưởng hành vi chương trình, nên chúng luôn tuột nhịp khỏi code đang sống và model dẫn dắt nó. Tài liệu và sơ đồ bên ngoài không chạm tới hành vi của chương trình, nên chúng tuột nhịp. Mặt khác, giao tiếp bằng lời và những sơ đồ thoáng chốc trên bảng trắng không đọng lại gây rối. Chính sự lệ thuộc vào code với tư cách phương tiện giao tiếp này thúc lập trình viên giữ code sạch và trong suốt.

</template>
</Parallel>

<Parallel>
<template #en>

But code as a design document does have its limits. It can overwhelm the reader with detail. Although its behavior is unambiguous, that doesn't mean it is obvious. And the meaning behind a behavior can be hard to convey. In other words, documenting exclusively through code has some of the same basic problems as using comprehensive UML diagrams. Of course, massive spoken communication within the team gives context and guidance around the code, but it is ephemeral and localized. And developers are not the only people who need to understand the model.

</template>
<template #vi>

Nhưng code với tư cách tài liệu thiết kế cũng có giới hạn của nó. Nó có thể nhấn chìm người đọc trong chi tiết. Dù hành vi của nó không mơ hồ, điều đó không nghĩa là nó hiển nhiên. Và cái nghĩa nằm sau một hành vi có thể khó truyền đạt. Nói cách khác, việc tài liệu hóa thuần qua code mang vài vấn đề nền tảng y như dùng sơ đồ UML toàn diện. Dĩ nhiên, khối lượng giao tiếp bằng lời khổng lồ trong đội trao bối cảnh và chỉ đường quanh code, nhưng nó thoáng qua và cục bộ. Và lập trình viên cũng không phải những người duy nhất cần hiểu model.

</template>
</Parallel>

<Parallel>
<template #en>

A document shouldn't try to do what the code already does well. The code already supplies the detail. It is an exact specification of program behavior.

</template>
<template #vi>

Một tài liệu đừng cố làm điều code đã làm tốt. Code đã cung cấp chi tiết. Nó là bản đặc tả chính xác của hành vi chương trình.

</template>
</Parallel>

<Parallel>
<template #en>

Other documents need to illuminate meaning, to give insight into large-scale structures, and to focus attention on core elements. Documents can clarify design intent when the programming language does not support a straightforward implementation of a concept. Written documents should complement the code and the talking.

</template>
<template #vi>

Những tài liệu khác cần thắp sáng nghĩa, trao ánh nhìn về các cấu trúc quy mô lớn, và lấy trọng tâm vào các phần tử lõi. Tài liệu có thể làm rõ dụng ý thiết kế khi ngôn ngữ lập trình không hỗ trợ cài đặt thẳng một khái niệm. Tài liệu viết nên bổ trợ cho code và cho lời nói.

</template>
</Parallel>

<BiHeading anchor="written-design-documents-s2" en="Documents Should Work for a Living and Stay Current" vi="Tài liệu phải tự kiếm cơm và giữ nhịp thời sự" />

<Parallel>
<template #en>

When I document a model in writing, I diagram small, carefully selected subsets of the model and surround them with text. I define the classes and their responsibilities in words and frame them in a context of meaning as only a natural language can. But the diagram shows some of the choices that have been made in formalizing and paring down the concepts into an object model. These diagrams can be somewhat casual-even hand-drawn. In addition to saving labor, hand-drawn diagrams have the advantage of feeling casual and temporary. These are good things to communicate because they are generally true of our model ideas.

</template>
<template #vi>

Khi tôi tài liệu hóa một model bằng văn bản, tôi vẽ sơ đồ cho những tập con nhỏ, được chọn kỹ của model và bao quanh chúng bằng chữ. Tôi định nghĩa các lớp cùng trách nhiệm của chúng bằng lời, và đặt chúng vào một bối cảnh nghĩa như chỉ ngôn ngữ tự nhiên mới làm nổi. Còn sơ đồ thì cho thấy một số lựa chọn đã được đưa ra khi hình thức hóa và gọt khái niệm thành một model đối tượng. Những sơ đồ này có thể khá thoải mái — thậm chí vẽ tay. Ngoài việc tiết kiệm công, sơ đồ vẽ tay còn có lợi thế của cảm giác hờ hững và tạm thời. Đó là những điều tốt để truyền đạt, vì chúng nói đúng sự thật chung về các ý tưởng model của chúng ta.

</template>
</Parallel>

<Parallel>
<template #en>

The greatest value of a design document is to explain the concepts of the model, help in navigating the detail of the code, and perhaps give some insight into the model's intended style of use. Depending on the philosophy of the team, the whole design document could be as simple as a set of sketches posted on the walls, or it could be substantial.

</template>
<template #vi>

Giá trị lớn nhất của một tài liệu thiết kế là giải thích các khái niệm của model, đỡ việc định hướng trong chi tiết của code, và có khi trao thêm ánh nhìn về phong cách sử dụng dự kiến của model. Tùy triết lý của đội, cả bộ tài liệu thiết kế có thể giản đơn như một bộ phác dán lên tường, hoặc cũng có thể đồ sộ.

</template>
</Parallel>

<Parallel>
<template #en>

A document must be involved in project activities. The easiest way to judge this is to observe the document's interaction with the UBIQUITOUS LANGUAGE. Is the document written in the language people speak on the project (now)? Is it written in the language embedded in the code?

</template>
<template #vi>

Một tài liệu phải tham dự vào các hoạt động của dự án. Cách xét dễ nhất là quan sát sự tương tác của tài liệu với ngôn ngữ phổ quát. Tài liệu có được viết bằng thứ ngôn ngữ người ta đang nói trong dự án (ngay lúc này)? Nó có được viết bằng ngôn ngữ nhúng trong code?

</template>
</Parallel>

<Parallel>
<template #en>

Listen to the UBIQUITOUS LANGUAGE and how it is changing. If the terms explained in a design document don't start showing up in conversations and code, the document is not fulfilling its purpose. Maybe the document is too big or complicated. Maybe it is not focused on a sufficiently important topic. People are either not reading it or not finding it compelling. If it is having no impact on the UBIQUITOUS LANGUAGE, something is wrong.

</template>
<template #vi>

Hãy lắng nghe ngôn ngữ phổ quát và nó đang đổi ra sao. Nếu các thuật ngữ được giải thích trong một tài liệu thiết kế chẳng bắt đầu xuất hiện trong hội thoại và trong code, thì tài liệu ấy chưa làm tròn dụng ý. Có lẽ tài liệu quá cồng hoặc quá rối. Có lẽ nó không tập trung vào một đề tài đủ quan trọng. Người ta hoặc không đọc nó, hoặc không thấy nó thuyết phục. Nếu nó không tác động gì tới ngôn ngữ phổ quát, thì đã có chỗ nào đó trục trặc.

</template>
</Parallel>

<Parallel>
<template #en>

Conversely, you may hear the UBIQUITOUS LANGUAGE changing naturally while a document is being left behind. Evidently the document does not seem relevant to people or does not seem important enough to update. It could safely be archived as history, but left active it could create confusion and hurt the project. And if a document isn't playing an important role, keeping it up to date through sheer will and discipline wastes effort.

</template>
<template #vi>

Ngược lại, bạn có thể nghe ngôn ngữ phổ quát đổi thay một cách tự nhiên trong lúc một tài liệu bị bỏ lại phía sau. Rõ là tài liệu ấy không thấy còn liên quan với mọi người, hoặc không đủ quan trọng để cập nhật. Lưu nó làm tư liệu lịch sử thì vô hại, nhưng để nó còn "sống" thì nó có thể gây rối và làm hại dự án. Và nếu một tài liệu không đảm nhận vai trò quan trọng nào thì việc giữ nó cập nhật bằng thuần ý chí và kỷ luật chỉ là phí công.

</template>
</Parallel>

<Parallel>
<template #en>

The UBIQUITOUS LANGUAGE allows other documents, such as requirements specifications, to be more concise and less ambiguous. As the domain model comes to reflect the most relevant knowledge of the business, application requirements become scenarios within that model, and the UBIQUITOUS LANGUAGE can be used to describe such a scenario in terms that directly connect to the MODEL-DRIVEN DESIGN (see Chapter 3). As a result, specifications can be written more simply, because they do not have to convey the business knowledge that lies behind the model.

</template>
<template #vi>

Ngôn ngữ phổ quát cho phép các tài liệu khác, như bản đặc tả yêu cầu, gọn hơn và ít mơ hồ hơn. Khi domain model dần phản chiếu tri thức nghiệp vụ liên quan nhất, yêu cầu của application trở thành các kịch bản bên trong model ấy, và ngôn ngữ phổ quát có thể dùng để mô tả một kịch bản như thế bằng những từ nối thẳng tới thiết kế hướng mô hình (model-driven design — xem Chương 3). Kết quả là các đặc tả có thể viết giản dị hơn, vì chúng không còn phải chở theo kho tri thức nghiệp vụ nằm sau model.

</template>
</Parallel>

<Parallel>
<template #en>

By keeping documents minimal and focusing them on complementing code and conversation, documents can stay connected to the project. Let the UBIQUITOUS LANGUAGE and its evolution be your guide to choosing documents that live and get woven into the project's activity.

</template>
<template #vi>

Bằng cách giữ tài liệu ở mức tối thiểu và xoáy chúng vào việc bổ trợ code cùng hội thoại, tài liệu có thể giữ kết nối với dự án. Hãy để ngôn ngữ phổ quát và sự tiến hóa của nó làm kim chỉ nam khi chọn những tài liệu còn thực sự sống và được dệt vào hoạt động của dự án.

</template>
</Parallel>
