---
title: "Foreword"
description: "Lời tựa (Foreword)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trang chủ</span><span class=\"nav-en\">Home</span></span>"
  link: "/"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lời nói đầu (Preface)</span><span class=\"nav-en\">Preface</span></span>"
  link: "/ch00/preface"
---

<BiHeading anchor="foreword" en="Foreword" vi="Lời tựa (Foreword)" />

<Parallel>
<template #en>

There are many things that make software development complex. But the heart of this complexity is the essential intricacy of the problem domain itself. If you're trying to add automation to complicated human enterprise, then your software cannot dodge this complexity-all it can do is control it.

</template>
<template #vi>

Có rất nhiều thứ khiến việc phát triển phần mềm trở nên phức tạp. Nhưng cốt lõi của sự phức tạp ấy nằm ngay trong độ tinh vi vốn có của miền vấn đề (domain). Nếu bạn cố gắng đưa tự động hóa vào một hoạt động doanh nghiệp phức tạp, thì phần mềm không thể né độ phức tạp này — mọi thứ nó làm được chỉ là kiểm soát nó.

</template>
</Parallel>

<Parallel>
<template #en>

The key to controlling complexity is a good domain model, a model that goes beyond a surface vision of a domain by introducing an underlying structure, which gives the software developers the leverage they need. A good domain model can be incredibly valuable, but it's not something that's easy to make. Few people can do it well, and it's very hard to teach.

</template>
<template #vi>

Chìa khóa để kiểm soát độ phức tạp là một domain model tốt — một model vượt qua tầm nhìn bề mặt về domain bằng cách đưa vào một cấu trúc nằm bên dưới, trao cho lập trình viên đòn bẩy mà họ cần. Một domain model tốt có thể vô cùng giá trị, nhưng tạo ra nó không hề dễ dàng. Rất ít người làm tốt việc này, và nó cũng rất khó để truyền dạy.

</template>
</Parallel>

<Parallel>
<template #en>

Eric Evans is one of those few who can create domain models well. I discovered this by working with him-one of those wonderful times when you find a client who's more skilled than you are. Our collaboration was short but enormous fun. Since then we've stayed in touch, and I've watched this book gestate slowly.

</template>
<template #vi>

Eric Evans là một trong số ít người có thể tạo ra domain model tốt. Tôi nhận ra điều đó khi làm việc cùng anh — một trong những dịp tuyệt vời mà bạn gặp được khách hàng còn giỏi hơn cả mình. Quãng cộng tác ngắn ngủi nhưng thú vị vô cùng. Từ đó chúng tôi vẫn giữ liên lạc, và tôi chứng kiến cuốn sách này từng bước thành hình một cách chậm rãi.

</template>
</Parallel>

<Parallel>
<template #en>

It's been well worth the wait.

</template>
<template #vi>

Mỗi phút chờ đợi đều hoàn toàn đáng giá.

</template>
</Parallel>

<Parallel>
<template #en>

This book has evolved into one that satisfies a huge ambition: To describe and build a vocabulary about the very art of domain modeling. To provide a frame of reference through which we can explain this activity as well as teach this hard-to-learn skill. It's a book that's given me many new ideas as it has taken shape, and I'd be astonished if even old hands at conceptual modeling don't get a raft of new ideas from reading this book.

</template>
<template #vi>

Cuốn sách đã trưởng thành thành một tác phẩm đáp được tham vọng lớn: mô tả và dựng nên một bộ từ vựng cho chính nghệ thuật mô hình hóa domain; cung cấp một khung tham chiếu để giải thích hoạt động này, đồng thời truyền dạy kỹ năng khó học ấy. Trong quá trình thành hình, cuốn sách đã mang lại cho tôi rất nhiều ý tưởng mới, và tôi sẽ rất ngạc nhiên nếu ngay cả những người lão luyện về mô hình hóa khái niệm mà đọc nó lại không nhặt được cả một mớ ý tưởng mới.

</template>
</Parallel>

<Parallel>
<template #en>

Eric also cements many of the things that we've learned over the years. First, in domain modeling, you shouldn't separate the concepts from the implementation. An effective domain modeler can not only use a whiteboard with an accountant, but also write Java with a programmer. Partly this is true because you cannot build a useful conceptual model without considering implementation issues. But the primary reason why concepts and implementation belong together is this: The greatest value of a domain model is that it provides a ubiquitous language that ties domain experts and technologists together.

</template>
<template #vi>

Eric cũng đúc kết lại nhiều điều mà chúng ta đã tích lũy qua những năm. Thứ nhất, khi mô hình hóa domain, bạn không nên tách rời khái niệm khỏi phần cài đặt. Một người mô hình hóa domain hiệu quả không chỉ có thể đứng trước bảng trắng cùng một kế toán viên, mà còn có thể viết Java cùng một lập trình viên. Một phần là vì bạn không thể dựng một model khái niệm hữu dụng mà không cân nhắc các vấn đề cài đặt. Nhưng lý do chính khiến khái niệm và cài đặt phải đi đôi với nhau là: giá trị lớn nhất của một domain model là nó cung cấp một ngôn ngữ phổ quát (ubiquitous language) gắn kết chuyên gia domain với những người làm kỹ thuật.

</template>
</Parallel>

<Parallel>
<template #en>

Another lesson you'll learn from this book is that domain models aren't first modeled and then implemented. Like many people, I've come to reject the phased thinking of "design, then build." But the lesson of Eric's experience is that the really powerful domain models evolve over time, and even the most experienced modelers find that they gain their best ideas after the initial releases of a system.

</template>
<template #vi>

Một bài học khác bạn rút ra từ cuốn sách này là các domain model không hề được mô hình hóa trước rồi mới cài đặt sau. Giống như nhiều người, tôi đã từ bỏ lối tư duy theo giai đoạn "thiết kế xong rồi mới xây dựng". Nhưng bài học từ kinh nghiệm của Eric là những domain model thực sự mạnh mẽ sẽ tiến hóa theo thời gian, và ngay cả những người mô hình hóa kỳ cựu nhất cũng nhận ra mình có những ý tưởng tốt nhất sau những bản phát hành đầu tiên của hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

I think, and hope, that this will be an enormously influential book. One that will add structure and cohesion to a very slippery field while it teaches a lot of people how to use a valuable tool. Domain models can have big consequences in controlling software development-in whatever language or environment they are implemented.

</template>
<template #vi>

Tôi nghĩ, và cũng hy vọng, đây sẽ là một cuốn sách có tầm ảnh hưởng lớn — một cuốn sách đem lại cấu trúc và sự gắn kết cho một lĩnh vực rất dễ trượt tay, đồng thời dạy rất nhiều người cách sử dụng một công cụ giá trị. Domain model có thể tạo ra hệ quả lớn trong việc kiểm soát sự phát triển phần mềm — bất kể nó được cài đặt bằng ngôn ngữ hay môi trường nào.

</template>
</Parallel>

<Parallel>
<template #en>

One final yet important thought. One of things I most respect about this book is that Eric is not afraid to talk about the times when he hasn't been successful. Most authors like to maintain an air of disinterested omnipotence. Eric makes it clear that like most of us, he's tasted both success and disappointment. The important thing is that he can learn from both-and more important for us is that he can pass on his lessons.

</template>
<template #vi>

Một ý nghĩ cuối cùng nhưng rất quan trọng. Điều tôi trân trọng nhất ở cuốn sách này là Eric không ngại kể về những lần mình thất bại. Đa số tác giả thích giữ vẻ đĩnh đạt toàn năng và phi lợi ích. Eric nói rõ rằng cũng như phần lớn chúng ta, anh từng nếm cả thành công lẫn thất vọng. Điều quan trọng là anh biết học từ cả hai — và quan trọng hơn nữa với chúng ta: anh truyền lại được những bài học ấy.

</template>
</Parallel>

<Parallel>
<template #en>

Martin Fowler April 2003

</template>
<template #vi>

Martin Fowler — Tháng Tư năm 2003

</template>
</Parallel>
