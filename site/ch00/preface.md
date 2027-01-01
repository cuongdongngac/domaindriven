---
title: "Preface"
description: "Lời nói đầu (Preface)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lời tựa (Foreword)</span><span class=\"nav-en\">Foreword</span></span>"
  link: "/ch00/foreword"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lời cảm ơn</span><span class=\"nav-en\">Acknowledgments</span></span>"
  link: "/ch00/acknowledgments"
---

<BiHeading anchor="preface" en="Preface" vi="Lời nói đầu (Preface)" />

<Parallel>
<template #en>

Leading software designers have recognized domain modeling and design as critical topics for at least 20 years, yet surprisingly little has been written about what needs to be done or how to do it. Although it has never been formulated clearly, a philosophy has emerged as an undercurrent in the object community, a philosophy I call domaindriven design.

</template>
<template #vi>

Các nhà thiết kế phần mềm hàng đầu đã thừa nhận mô hình hóa domain và thiết kế domain là những chủ đề sống còn trong ít nhất 20 năm qua, nhưng điều đáng ngạc nhiên là rất ít tư liệu viết về cần làm gì và làm thế nào. Dù chưa từng được diễn đạt rõ ràng, một tư tưởng vẫn âm ỉ chảy ngầm trong cộng đồng hướng đối tượng — một tư tưởng mà tôi gọi là domain-driven design.

</template>
</Parallel>

<Parallel>
<template #en>

I have spent the past decade developing complex systems in several business and technical domains. In my work, I have tried best practices in design and development process as they have emerged from the leaders in object-oriented development. Some of my projects were very successful; a few failed. A feature common to the successes was a rich domain model that evolved through iterations of design and became part of the fabric of the project.

</template>
<template #vi>

Suốt thập kỷ qua, tôi phát triển các hệ thống phức tạp trong nhiều domain nghiệp vụ và kỹ thuật. Trong công việc, tôi đã áp dụng những thực hành tốt nhất về thiết kế và quy trình phát triển theo đúng như giới dẫn đầu hướng đối tượng đưa ra. Một số dự án của tôi rất thành công; một vài dự án thất bại. Điểm chung của các dự án thành công là một domain model giàu tri thức, tiến hóa qua từng vòng lặp thiết kế và trở thành một phần trong kết cấu của chính dự án.

</template>
</Parallel>

<Parallel>
<template #en>

This book provides a framework for making design decisions and a technical vocabulary for discussing domain design. It is a synthesis of widely accepted best practices along with my own insights and experiences. Software development teams facing complex domains can use this framework to approach domain-driven design systematically.

</template>
<template #vi>

Cuốn sách này cung cấp một khung để đưa ra quyết định thiết kế và một bộ từ vựng kỹ thuật để bàn luận về thiết kế domain. Đó là sự tổng hợp của các thực hành tốt đã được thừa nhận rộng rãi, cùng với những hiểu biết và kinh nghiệm riêng của tôi. Các đội phát triển phần mềm đối mặt với domain phức tạp có thể dùng khung này để tiếp cận domain-driven design một cách hệ thống.

</template>
</Parallel>

<BiHeading anchor="preface-s1" en="Contrasting Three Projects" vi="So sánh ba dự án" />

<Parallel>
<template #en>

Three projects stand out in my memory as vivid examples of how dramatically domain design practice can affect development results. Although all three projects delivered useful software, only one achieved its ambitious objectives and produced complex software that continued to evolve to meet the ongoing needs of the organization.

</template>
<template #vi>

Ba dự án nổi bật trong ký ức của tôi như những ví dụ sống động cho thấy thực hành thiết kế domain có thể tác động đến kết quả phát triển mạnh mẽ đến mức nào. Cả ba dự án đều bàn giao phần mềm hữu dụng, nhưng chỉ một dự án đạt được các mục tiêu đầy tham vọng và tạo ra phần mềm phức tạp tiếp tục tiến hóa để đáp ứng nhu cầu triền miên của tổ chức.

</template>
</Parallel>

<Parallel>
<template #en>

I watched one project get out of the gate fast, by delivering a useful, simple Web-based trading system. Developers were flying by the seat of their pants, but this didn't hinder them because simple software can be written with little attention to design. As a result of this initial success, expectations for future development were sky-high. That is when I was asked to work on the second version. When I took a close look, I saw that they lacked a domain model, or even a common language on the project, and were saddled with an unstructured design. The project leaders did not agree with my assessment, and I declined the job. A year later, the team found itself bogged down and unable to deliver a second version. Although their use of technology was not exemplary, it was the business logic that overcame them. Their first release had ossified prematurely into a highmaintenance legacy.

</template>
<template #vi>

Tôi chứng kiến một dự án xuất phát rất nhanh bằng cách bàn giao một hệ thống giao dịch trên Web đơn giản mà hữu dụng. Các lập trình viên làm việc hoàn toàn theo phản xạ, nhưng điều đó không cản trở họ, vì phần mềm đơn giản vốn có thể được viết mà chẳng cần chú tâm nhiều đến thiết kế. Chính thành công ban đầu ấy đẩy kỳ vọng cho việc phát triển tiếp theo lên tận mây. Đó là lúc tôi được mời tham gia phiên bản thứ hai. Nhìn gần mới thấy họ thiếu hẳn một domain model, thậm chí không có một ngôn ngữ chung nào trong dự án, và phải gánh một thiết kế không kết cấu. Lãnh đạo dự án không đồng ý với đánh giá của tôi, và tôi từ chối công việc ấy. Một năm sau, đội ngũ mắc kẹt trong lầy và không thể bàn giao phiên bản thứ hai. Dù cách họ dùng công nghệ chưa phải mẫu mực, thứ đánh bại họ chính là logic nghiệp vụ. Bản phát hành đầu tiên của họ đã cứng lại thành một di sản nặng gánh duy trì sớm một cách bất thường.

</template>
</Parallel>

<Parallel>
<template #en>

Lifting this ceiling on complexity calls for a more serious approach to the design of domain logic. Early in my career, I was fortunate to end up on a project that did emphasize domain design. This project, in a domain at least as complex as the first one, also started with a modest initial success, delivering a simple application for institutional traders. But in this case, the initial delivery was followed up with successive accelerations of development. Each iteration opened exciting new options for integrating and elaborating the functionality of the previous release. The team was able to respond to the needs of the traders with flexibility and expanding capability. This upward trajectory was directly attributable to an incisive domain model, repeatedly refined and expressed in code. As the team gained new insight into the domain, the model deepened. The quality of communication improved not only among developers but also between developers and domain experts, and the design-far from imposing an ever-heavier maintenance burden-became easier to modify and extend.

</template>
<template #vi>

Muốn nâng được trần độ phức tạp ấy, cách tiếp cận nghiêm túc hơn với thiết kế logic domain là điều bắt buộc. Sớm trong sự nghiệp, tôi may mắn nằm trong một dự án thực sự chú trọng thiết kế domain. Dự án này nằm trong một domain phức tạp không kém dự án đầu, cũng khởi đầu bằng một thành công khiêm tốn: bàn giao một application đơn giản cho các trader tổ chức. Nhưng lần này, sau lần bàn giao đầu tiên là những đà tăng tốc phát triển nối tiếp nhau. Mỗi vòng lặp mở ra các lựa chọn mới thú vị để tích hợp và phát triển thêm chức năng của bản phát hành trước. Đội ngũ có thể đáp ứng nhu cầu của các trader bằng sự linh hoạt và năng lực ngày càng rộng. Đà đi lên ấy bắt nguồn trực tiếp từ một domain model sắc bén, được tinh chỉnh và diễn đạt bằng code lặp đi lặp lại. Cứ mỗi lần đội ngũ có hiểu biết mới về domain, model lại sâu thêm. Chất lượng giao tiếp không chỉ tốt lên giữa các lập trình viên mà còn giữa lập trình viên với chuyên gia domain; còn thiết kế — thay vì gánh một chi phí duy trì ngày càng nặng — lại càng lúc càng dễ sửa đổi và mở rộng.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, projects don't arrive at such a virtuous cycle just by taking models seriously. One project from my past started with lofty aspirations to build a global enterprise system based on a domain model, but after years of disappointment, it lowered its sights and settled into conventionality. The team had good tools and a good understanding of the business, and it gave careful attention to modeling. But a poorly chosen separation of developer roles disconnected modeling from implementation, so that the design did not reflect the deep analysis that was going on. In any case, the design of detailed business objects was not rigorous enough to support combining them in elaborate applications. Repeated iteration produced no improvement in the code, due to uneven skill levels among developers, who had no awareness of the informal body of style and technique for creating model-based objects that also function as practical, running software. As months rolled by, development work became mired in complexity and the team lost its cohesive vision of the system. After years of effort, the project did produce modest, useful software, but the team had given up its early ambitions along with the model focus.

</template>
<template #vi>

Đáng tiếc, dự án không thể chạm tới vòng tuần hoàn lành mạnh ấy chỉ bằng việc coi trọng model. Một dự án trong quá khứ của tôi khởi đầu với khát vọng cao vời: xây một hệ thống doanh nghiệp toàn cầu dựa trên domain model, nhưng sau nhiều năm thất vọng, nó hạ thấp tầm nhìn và quay về lối mòn. Đội ngũ có công cụ tốt, hiểu nghiệp vụ tốt, và rất chăm chú đến việc mô hình hóa. Nhưng một sự phân vai lập trình viên được chọn sai đã cắt mô hình hóa khỏi cài đặt, khiến thiết kế không phản ánh được mạch phân tích sâu đang diễn ra. Hơn nữa, thiết kế các đối tượng nghiệp vụ chi tiết cũng không đủ chặt để có thể kết hợp chúng trong những application phức tạp. Các vòng lặp lặp đi lặp lại không cải thiện được code, vì trình độ các lập trình viên không đều, và họ không biết đến kho phong cách và kỹ thuật không chính thức để tạo ra các đối tượng dựa trên model mà vừa là phần mềm chạy thực dụng. Cứ thế những tháng cuộn trôi, công việc phát triển lún sâu vào độ phức tạp và đội ngũ đánh mất tầm nhìn gắn kết về hệ thống. Sau nhiều năm nỗ lực, dự án vẫn làm ra phần mềm hữu dụng khiêm tốn, nhưng đội ngũ đã buông các tham vọng ban đầu, cùng luôn với trọng tâm là model.

</template>
</Parallel>

<BiHeading anchor="preface-s2" en="The Challenge of Complexity" vi="Thách thức của sự phức tạp" />

<Parallel>
<template #en>

Many things can put a project off course: bureaucracy, unclear objectives, and lack of resources, to name a few. But it is the approach to design that largely determines how complex software can become. When complexity gets out of hand, developers can no longer understand the software well enough to change or extend it easily and safely. On the other hand, a good design can create opportunities to exploit those complex features.

</template>
<template #vi>

Rất nhiều thứ có thể đẩy dự án lệch hướng: quan liêu, mục tiêu mơ hồ, thiếu nguồn lực, chỉ kể vài ví dụ. Nhưng chính cách tiếp cận thiết kế mới phần lớn quyết định phần mềm có thể trở nên phức tạp đến đâu. Khi độ phức tạp vượt khỏi tầm kiểm soát, lập trình viên không còn hiểu phần mềm đủ sâu để thay đổi hay mở rộng nó một cách dễ dàng và an toàn. Ngược lại, một thiết kế tốt có thể tạo cơ hội để khai thác chính những tính năng phức tạp ấy.

</template>
</Parallel>

<Parallel>
<template #en>

Some design factors are technological. A great deal of effort has gone into the design of networks, databases, and other technical dimensions of software. Many books have been written about how to solve these problems. Legions of developers have cultivated their skills and followed each technical advancement.

</template>
<template #vi>

Một số yếu tố thiết kế mang tính công nghệ. Biết bao công sức đã đổ vào thiết kế mạng, cơ sở dữ liệu và các phương diện kỹ thuật khác của phần mềm. Rất nhiều sách đã viết về cách giải quyết những bài toán đó. Cả một đạo quân lập trình viên đã trau giỏi kỹ năng và bám sát từng bước tiến kỹ thuật.

</template>
</Parallel>

<Parallel>
<template #en>

Yet the most significant complexity of many applications is not technical. It is in the domain itself, the activity or business of the user. When this domain complexity is not handled in the design, it won't matter that the infrastructural technology is well conceived. A successful design must systematically deal with this central aspect of the software.

</template>
<template #vi>

Tuy vậy, độ phức tạp đáng kể nhất của nhiều application không nằm ở kỹ thuật. Nó nằm trong chính domain — hoạt động hay nghiệp vụ của người dùng. Khi độ phức tạp của domain không được xử lý trong thiết kế, thì công nghệ hạ tầng có khéo mấy cũng chẳng cứu vãn được. Một thiết kế thành công phải xử lý một cách hệ thống đúng phương diện trung tâm này của phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

The premise of this book is twofold:

</template>
<template #vi>

Tiền đề của cuốn sách này gồm hai điểm:

</template>
</Parallel>

<Parallel>
<template #en>

1. For most software projects, the primary focus should be on the domain and domain logic.
2. Complex domain designs should be based on a model.

</template>
<template #vi>

1. Với phần lớn dự án phần mềm, trọng tâm hàng đầu phải là domain và logic của domain.
2. Thiết kế cho domain phức tạp phải dựa trên một model.

</template>
</Parallel>

<Parallel>
<template #en>

Domain-driven design is both a way of thinking and a set of priorities, aimed at accelerating software projects that have to deal with complicated domains. To accomplish that goal, this book presents an extensive set of design practices, techniques, and principles.

</template>
<template #vi>

Domain-driven design vừa là một lối tư duy vừa là một tập thứ tự ưu tiên, hướng tới tăng tốc cho các dự án phần mềm buộc phải đối phó với domain phức tạp. Để đạt mục tiêu đó, cuốn sách trình bày một bộ thực hành, kỹ thuật và nguyên tắc thiết kế khá đầy đủ.

</template>
</Parallel>

<BiHeading anchor="preface-s3" en="Design Versus Development Process" vi="Thiết kế và quy trình phát triển" />

<Parallel>
<template #en>

Design books. Process books. They seldom even reference each other. Each topic is complex in its own right. This is a design book, but I believe that design and process are inextricable. Design concepts must be implemented successfully or else they will dry up into academic discussion.

</template>
<template #vi>

Sách về thiết kế. Sách về quy trình. Chúng hiếm khi nhắc đến nhau. Từng chủ đề vốn đã phức tạp theo cách riêng của nó. Đây là một cuốn sách về thiết kế, nhưng tôi tin rằng thiết kế và quy trình không thể tách rời. Khái niệm thiết kế phải được cài đặt thành công, nếu không nó sẽ khô héo thành những thảo luận mang tính học thuật.

</template>
</Parallel>

<Parallel>
<template #en>

When people learn design techniques, they feel excited by the possibilities. Then the messy realities of a real project descend on them. They can't fit the new design ideas with the technology they must use. Or they don't know when to let go of a particular design aspect in the interest of time and when to dig in their heels and find a clean solution. Developers can and do talk with each other abstractly about the application of design principles, but it is more natural to talk about how real things get done. So, although this is a design book, I'm going to barge right across that artificial boundary into process when I need to. This will help put design principles in context.

</template>
<template #vi>

Khi học các kỹ thuật thiết kế, người ta háo hức với những khả năng mở ra. Rồi thực tế lộn xộn của một dự án thật ập xuống. Họ không thể khớp những ý tưởng thiết kế mới với công nghệ buộc phải dùng. Hoặc họ không biết khi nào nên buông một khía cạnh thiết kế nào đó vì thời gian, và khi nào phải đứng vững để tìm một lời giải sạch. Các lập trình viên có thể và vẫn trao đổi với nhau một cách trừu tượng về việc áp dụng nguyên tắc thiết kế, nhưng tự nhiên hơn là bàn về việc mọi thứ thật sự được hoàn thành ra sao. Vì thế, dù đây là sách về thiết kế, tôi sẽ vượt thẳng qua ranh giới nhân tạo ấy sang phần quy trình mỗi khi cần. Điều đó giúp đặt các nguyên tắc thiết kế đúng ngữ cảnh.

</template>
</Parallel>

<Parallel>
<template #en>

This book is not tied to a particular methodology, but it is oriented toward the new family of "Agile development processes." Specifically, it assumes that a couple of practices are in place on the project. These two practices are prerequisites for applying the approach in this book.

</template>
<template #vi>

Cuốn sách không ràng buộc vào một methodology cụ thể, nhưng nghiêng về họ "quy trình phát triển Agile" mới xuất hiện. Cụ thể, nó giả định dự án đã có sẵn một cặp thực hành. Hai thực hành này là điều kiện tiên quyết để áp dụng cách tiếp cận trong sách.

</template>
</Parallel>

<Parallel>
<template #en>

1. Development is iterative. Iterative development has been advocated and practiced for decades, and it is a cornerstone of Agile development methods. There are many good discussions in the literature of Agile development and Extreme Programming (or XP), among them, Surviving Object-Oriented Projects (Cockburn 1998) and Extreme Programming Explained (Beck 1999).
2. Developers and domain experts have a close relationship. Domaindriven design crunches a huge amount of knowledge into a model that reflects deep insight into the domain and a focus on the key concepts. This is a collaboration between those who know the domain and those who know how to build software.

</template>
<template #vi>

1. Việc phát triển mang tính lặp. Phát triển lặp đã được đề xướng và thực hành qua nhiều thập kỷ, và là viên gạch nền của các phương pháp Agile. Có rất nhiều bàn luận hay trong tư liệu về phát triển Agile và Extreme Programming (hay XP), trong đó có *Surviving Object-Oriented Projects* (Cockburn 1998) và *Extreme Programming Explained* (Beck 1999).
2. Lập trình viên và chuyên gia domain có quan hệ gắn bó mật thiết. Domain-driven design chắt lọc một khối lượng tri thức khổng lồ vào một model phản ánh hiểu biết sâu về domain và tập trung vào các khái niệm then chốt. Đó là sự cộng tác giữa những người hiểu domain và những người biết cách xây phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

Because development is iterative, this collaboration must continue throughout the project's life.

</template>
<template #vi>

Vì việc phát triển mang tính lặp, sự cộng tác này phải kéo dài suốt vòng đời của dự án.

</template>
</Parallel>

<Parallel>
<template #en>

Extreme Programming, conceived by Kent Beck, Ward Cunningham, and others (see Extreme Programming Explained [Beck 2000]), is the most prominent of the Agile processes and the one I have worked with most. Throughout this book, to make explanations concrete, I will use XP as the basis for discussion of the interaction of design and process. The principles illustrated are easily adapted to other Agile processes.

</template>
<template #vi>

Extreme Programming, do Kent Beck, Ward Cunningham và những người khác nghĩ ra (xem *Extreme Programming Explained* [Beck 2000]), là quy trình Agile nổi bật nhất và cũng là quy trình tôi làm việc cùng nhiều nhất. Xuyên suốt cuốn sách, để lời giải thích cụ thể, tôi sẽ dùng XP làm nền cho việc bàn về sự tương tác giữa thiết kế và quy trình. Các nguyên tắc được minh họa đều dễ chuyển sang các quy trình Agile khác.

</template>
</Parallel>

<Parallel>
<template #en>

In recent years there has been a rebellion against elaborate development methodologies that burden projects with useless, static documents and obsessive upfront planning and design. Instead, the Agile processes, such as XP, emphasize the ability to cope with change and uncertainty.

</template>
<template #vi>

Vài năm gần đây xuất hiện làn sóng phản kháng các quy trình phát triển rườm rà — thứ chất lên vai dự án những tài liệu tĩnh vô dụng và việc cuồng nhiệt hoạch định, thiết kế từ trước. Thay vào đó, các quy trình Agile như XP nhấn mạnh khả năng ứng phó với thay đổi và bất định.

</template>
</Parallel>

<Parallel>
<template #en>

Extreme Programming recognizes the importance of design decisions, but it strongly resists upfront design. Instead, it puts an admirable effort into communication and improving the project's ability to change course rapidly. With that ability to react, developers can use the "simplest thing that could work" at any stage of a project and then continuously refactor, making many small design improvements, ultimately arriving at a design that fits the customer's true needs.

</template>
<template #vi>

Extreme Programming thừa nhận tầm quan trọng của các quyết định thiết kế, nhưng kiên quyết chống lại thiết kế dồn hết lên trước. Thay vào đó, nó dồn một nỗ lực đáng khen vào giao tiếp và vào việc cải thiện khả năng đổi hướng nhanh của dự án. Với khả năng phản ứng ấy, lập trình viên có thể dùng "thứ đơn giản nhất mà vẫn chạy được" ở bất kỳ giai đoạn nào, rồi liên tục tái cấu trúc (refactoring), thực hiện nhiều cải thiện thiết kế nhỏ, và cuối cùng đến được một thiết kế vừa đúng nhu cầu thật của khách hàng.

</template>
</Parallel>

<Parallel>
<template #en>

This minimalism has been a much-needed antidote to some of the excesses of design enthusiasts. Projects have been bogged down by cumbersome documents that provided little value. They have suffered from "analysis paralysis," with team members so afraid of an imperfect design that they made no progress at all. Something had to change.

</template>
<template #vi>

Chủ nghĩa tối giản này là liều thuốc giải rất cần thiết cho những thái quá của những người say mê thiết kế. Biết bao dự án lún sâu vì những tài liệu cồng kềnh mà ít mang lại giá trị. Chúng đã từng bệnh "liệt phân tích", khi thành viên đội sợ một thiết kế chưa hoàn hảo đến mức không tiến thêm được chút nào. Cần phải có gì đó thay đổi.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, some of these process ideas can be misinterpreted. Each person has a different definition of "simplest." Continuous refactoring is a series of small redesigns; developers without solid design principles will produce a code base that is hard to understand or change-the opposite of agility. And although fear of unanticipated requirements often leads to overengineering, the attempt to avoid overengineering can develop into another fear: a fear of doing any deep design thinking at all.

</template>
<template #vi>

Đáng tiếc, một số ý tưởng quy trình như vậy có thể bị diễn giải sai. Mỗi người có một định nghĩa riêng về "đơn giản nhất". Tái cấu trúc liên tục là một chuỗi thiết kế lại nhỏ; lập trình viên thiếu nền tảng nguyên tắc thiết kế vững sẽ tạo ra một code base khó hiểu khó sửa — điều ngược với tinh thần linh hoạt. Và dù nỗi sợ yêu cầu ngoài dự đoán thường dẫn tới over-engineering, cố tránh over-engineering lại có thể đẻ ra một nỗi sợ khác: sợ luôn luôn không dám nghĩ sâu bất cứ điều gì về thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, XP works best for developers with a sharp design sense. The XP process assumes that you can improve a design by refactoring, and that you will do this often and rapidly. But past design choices make refactoring itself either easier or harder. The XP process attempts to increase team communication, but model and design choices clarify or confuse communication.

</template>
<template #vi>

Thực ra, XP phát huy tốt nhất với những lập trình viên có giác quan thiết kế sắc bén. Quy trình XP giả định rằng bạn có thể cải thiện thiết kế bằng refactoring, và rằng bạn sẽ làm việc ấy thường xuyên và nhanh. Nhưng chính những lựa chọn thiết kế trong quá khứ khiến refactoring dễ hơn hay khó hơn. Quy trình XP cố tăng giao tiếp trong đội, nhưng các lựa chọn về model và thiết kế mới là thứ làm giao tiếp sáng rõ hoặc rối ren.

</template>
</Parallel>

<Parallel>
<template #en>

This book intertwines design and development practice and illustrates how domain-driven design and Agile development reinforce each other. A sophisticated approach to domain modeling within the context of an Agile development process will accelerate development. The interrelationship of process with domain development makes this approach more practical than any treatment of "pure" design in a vacuum.

</template>
<template #vi>

Cuốn sách này đan xen thiết kế với thực hành phát triển, và minh họa cách domain-driven design và phát triển Agile tiếp sức cho nhau. Một cách tiếp cận tinh tế về mô hình hóa domain, đặt trong bối cảnh một quy trình phát triển Agile, sẽ tăng tốc việc phát triển. Chính quan hệ tương hỗ giữa quy trình với việc phát triển domain khiến cách tiếp cận này thực dụng hơn bất cứ cách bàn về thiết kế "thuần khiết" nào trong chân không.

</template>
</Parallel>

<BiHeading anchor="preface-s4" en="The Structure of This Book" vi="Cấu trúc cuốn sách" />

<Parallel>
<template #en>

The book is divided into four major sections:

</template>
<template #vi>

Cuốn sách chia làm bốn phần lớn:

</template>
</Parallel>

<Parallel>
<template #en>

Part I: Putting the Domain Model to Work presents the basic goals of domain-driven development; these goals motivate the practices in later sections. Because there are so many approaches to software development, Part I defines terms and gives an overview of the implications of using the domain model to drive communication and design.

</template>
<template #vi>

Phần I — Đưa mô hình domain vào vận hành — trình bày các mục tiêu nền tảng của phát triển theo hướng domain; chính các mục tiêu này tạo động cơ cho những thực hành ở các phần sau. Vì có quá nhiều cách tiếp cận phát triển phần mềm, Phần I định nghĩa thuật ngữ và tổng quan về hệ quả của việc dùng domain model để dẫn dắt giao tiếp và thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

Part II: The Building Blocks of a Model-Driven Design condenses a core of best practices in object-oriented domain modeling into a set of basic building blocks. This section focuses on bridging the gap between models and practical, running software. Sharing these standard patterns brings order to the design. Team members more easily understand each other's work. Using standard patterns also contributes terminology to a common language, which all team members can use to discuss model and design decisions.

</template>
<template #vi>

Phần II — Các khối xây dựng của thiết kế hướng model — cô đọng một lõi thực hành tốt nhất trong mô hình hóa domain hướng đối tượng thành một bộ khối xây dựng cơ bản. Phần này tập trung bắc cầu qua khoảng trống giữa model và phần mềm chạy được, thực dụng. Việc chia sẻ các pattern chuẩn ấy đem lại trật tự cho thiết kế. Thành viên đội dễ hiểu công việc của nhau hơn. Dùng pattern chuẩn cũng đóng góp thuật ngữ cho một ngôn ngữ chung, thứ mà mọi thành viên đều có thể dùng để bàn về các quyết định model và thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

But the main point of this section is to focus on the kinds of decisions that keep the model and implementation aligned with each other, each reinforcing the other's effectiveness. This alignment requires attention to the detail of individual elements. Careful crafting at this small scale gives developers a steady foundation from which to apply the modeling approaches of Parts III and IV.

</template>
<template #vi>

Nhưng điểm chính của phần này là tập trung vào kiểu quyết định giữ cho model và phần cài đặt khớp với nhau, mỗi bên tăng hiệu quả của bên kia. Sự khớp ấy đòi hỏi chú tâm đến từng chi tiết của từng phần tử. Sự chạm khắc cẩn thận ở phạm vi nhỏ này trao cho lập trình viên một nền tảng vững để áp dụng các cách tiếp cận mô hình hóa của Phần III và Phần IV.

</template>
</Parallel>

<Parallel>
<template #en>

Part III: Refactoring Toward Deeper Insight goes beyond the building blocks to the challenge of assembling them into practical models that provide the payoff. Rather than jumping directly into esoteric design principles, this section emphasizes the discovery process. Valuable models do not emerge immediately; they require a deep understanding of the domain. That understanding comes from diving in, implementing an initial design based on a probably naive model, and then transforming it again and again. Each time the team gains insight, the model is transformed to reveal that richer knowledge, and the code is refactored to reflect the deeper model and make its potential available to the application. Then, once in a while, this onion peeling leads to an opportunity to break through to a much deeper model, attended by a rush of profound design changes.

</template>
<template #vi>

Phần III — Tái cấu trúc hướng tới hiểu biết sâu hơn — vượt qua các khối xây dựng để đối mặt thử thách lắp ghép chúng thành những model thực dụng mang lại giá trị. Thay vì lao thẳng vào các nguyên tắc thiết kế hàn lâm khó hiểu, phần này nhấn mạnh tiến trình khám phá. Model giá trị không xuất hiện ngay lập tức; chúng đòi hỏi hiểu biết sâu về domain. Hiểu biết ấy đến từ việc dấn thân vào, cài đặt một thiết kế ban đầu dựa trên một model có lẽ còn ngây thơ, rồi liên tục biến đổi nó. Cứ mỗi lần đội ngũ giành được ánh sáng mới, model được biến đổi để hé lộ tri thức phong phú hơn, và code được tái cấu trúc để phản ánh model sâu hơn, đem tiềm năng ấy đến cho application. Rồi thỉnh thoảng, quá trình bóc vỏ hành tây này mở ra cơ hội đột phá sang một model sâu hơn hẳn, kèm theo một cơn lũ thay đổi thiết kế sâu sắc.

</template>
</Parallel>

<Parallel>
<template #en>

Exploration is inherently open-ended, but it does not have to be random. Part III delves into modeling principles that can guide choices along the way, and techniques that help direct the search.

</template>
<template #vi>

Khám phá vốn dĩ không có điểm dừng, nhưng không có nghĩa là tùy tiện. Phần III đào sâu vào các nguyên tắc mô hình hóa có thể dẫn đường cho từng lựa chọn, cùng những kỹ thuật giúp định hướng cuộc tìm kiếm.

</template>
</Parallel>

<Parallel>
<template #en>

Part IV: Strategic Design deals with situations that arise in complex systems, larger organizations, and interactions with external systems and legacy systems. This section explores a triad of principles that apply to the system as a whole: context, distillation, and large-scale structure. Strategic design decisions are made by teams, or even among teams. Strategic design enables the goals of Part I to be realized on a larger scale, for a big system or an application that fits into a sprawling, enterprise-wide network.

</template>
<template #vi>

Phần IV — Thiết kế chiến lược — xử lý những tình huống nảy sinh trong hệ thống phức tạp, tổ chức lớn, và sự tương tác với hệ thống ngoài và hệ thống di sản. Phần này khám phá bộ ba nguyên tắc áp dụng cho toàn hệ thống: bối cảnh (context), chưng cất (distillation) và cấu trúc quy mô lớn (large-scale structure). Các quyết định thiết kế chiến lược được đưa ra ở cấp đội, thậm chí giữa các đội. Thiết kế chiến lược giúp các mục tiêu của Phần I thành hiện thực ở quy mô lớn hơn, cho một hệ thống khổng lồ hoặc một application nằm trong mạng lưới rộng khắp toàn doanh nghiệp.

</template>
</Parallel>

<Parallel>
<template #en>

Throughout the book, discussions are illustrated not with oversimplified, "toy" problems, but with realistic examples adapted from actual projects.

</template>
<template #vi>

Xuyên suốt cuốn sách, các bàn luận không minh họa bằng bài toán "đồ chơi" quá đơn giản, mà bằng những ví dụ thực tế chắt từ các dự án thật.

</template>
</Parallel>

<Parallel>
<template #en>

Much of the book is written as a set of "patterns." Readers should be able to understand the material without concern about this device, but those who are interested in the style and format of the patterns may want to read the appendix.

</template>
<template #vi>

Phần lớn cuốn sách được viết dưới dạng một bộ "pattern". Người đọc hoàn toàn có thể hiểu nội dung mà không cần bận tâm về cách tổ chức này, nhưng ai quan tâm phong cách và khuôn mẫu của pattern có thể đọc phần phụ lục.

</template>
</Parallel>

<Parallel>
<template #en>

Supplemental materials can be found at http://domaindrivendesign.org, including additional example code and community discussion.

</template>
<template #vi>

Tài liệu bổ sung có tại http://domaindrivendesign.org, gồm thêm code ví dụ và các thảo luận của cộng đồng.

</template>
</Parallel>

<BiHeading anchor="preface-s5" en="Who Should Read This Book" vi="Ai nên đọc cuốn sách này" />

<Parallel>
<template #en>

This book is written primarily for developers of object-oriented software. Most members of a software project team can benefit from some parts of the book. It will make the most sense to people who are currently involved with a project, trying to do some of these things as they go through, and to people who already have deep experience with such projects.

</template>
<template #vi>

Cuốn sách viết trước hết cho lập trình viên phần mềm hướng đối tượng. Phần lớn thành viên của một đội dự án phần mềm đều có thể hưởng lợi từ vài phần của sách. Nó sẽ có ý nghĩa nhất với những người đang trực tiếp tham gia một dự án, vừa làm vừa thử vận dụng những điều này, và với những người vốn đã có kinh nghiệm sâu với loại dự án như vậy.

</template>
</Parallel>

<Parallel>
<template #en>

Some knowledge of object-oriented modeling is necessary to benefit from this book. The examples include UML diagrams and Java code, so the ability to read those languages at a basic level is important, but it is unnecessary to have mastered the details of either. Knowledge of Extreme Programming will add perspective to the discussions of development process, but the material should be understandable to those without background knowledge.

</template>
<template #vi>

Cần có một chút kiến thức về mô hình hóa hướng đối tượng mới hưởng lợi trọn vẹn từ cuốn sách. Các ví dụ có sơ đồ UML và code Java, nên khả năng đọc hai "ngôn ngữ" ấy ở mức cơ bản là điều quan trọng, nhưng không cần thành thạo chi tiết của bất kỳ cái nào. Kiến thức về Extreme Programming sẽ thêm một góc nhìn cho các bàn luận về quy trình phát triển, song người đọc thiếu nền tảng đó vẫn hiểu được nội dung.

</template>
</Parallel>

<Parallel>
<template #en>

For intermediate software developers-readers who already know something of object-oriented design and may have read one or two software design books-this book will fill in gaps and provide perspective on how object modeling fits into real life on a software project. The book will help intermediate developers learn to apply sophisticated modeling and design skills to practical problems.

</template>
<template #vi>

Với lập trình viên trung cấp — người đã biết chút ít về thiết kế hướng đối tượng và có thể đã đọc qua một hai cuốn sách thiết kế phần mềm — cuốn sách này sẽ lấp các khoảng trống và mở góc nhìn về chỗ đứng của mô hình hóa đối tượng trong đời thực của một dự án phần mềm. Cuốn sách sẽ giúp lập trình viên trung cấp học cách áp dụng kỹ năng mô hình hóa và thiết kế tinh tế vào các bài toán thực dụng.

</template>
</Parallel>

<Parallel>
<template #en>

Advanced or expert software developers will be interested in the book's comprehensive framework for dealing with the domain. This systematic approach to design will help technical leaders guide their teams down this path. Also, the coherent terminology used throughout the book will help advanced developers communicate with their peers.

</template>
<template #vi>

Lập trình viên trình độ cao hoặc chuyên gia sẽ quan tâm tới khung toàn diện của cuốn sách để xử lý domain. Cách tiếp cận thiết kế hệ thống này sẽ giúp người dẫn đầu kỹ thuật dắt đội của mình đi trên con đường ấy. Hơn nữa, hệ thuật ngữ nhất quán xuyên suốt cuốn sách sẽ giúp các lập trình viên trình độ cao giao tiếp với đồng nghiệp.

</template>
</Parallel>

<Parallel>
<template #en>

This book is a narrative, and it can be read from beginning to end, or from the beginning of any chapter. Readers of various backgrounds may wish to take different paths through the book, but I do recommend that all readers start with the introduction to Part I, as well as Chapter 1. Beyond that, the core is probably Chapters 2, 3, 9, and 14. A skimmer who already has some grasp of a topic should be able to pick up the main points by reading headings and bold text. A very advanced reader may want to skim Parts I and II and will probably be most interested in Parts III and IV.

</template>
<template #vi>

Cuốn sách mang hình thức một câu chuyện, có thể đọc từ đầu đến cuối, hoặc từ đầu bất kỳ chương nào. Bạn đọc với nền tảng khác nhau có thể muốn đi những lộ trình khác nhau qua cuốn sách, nhưng tôi thật lòng khuyên mọi người đều bắt đầu với phần dẫn nhập Phần I và Chương 1. Vượt qua đó, lõi của sách có lẽ là Chương 2, 3, 9 và 14. Người lướt nhanh đã nắm chút ít một chủ đề thì có thể nắm các luận điểm chính chỉ bằng cách đọc tiêu đề và chữ đậm. Bạn đọc rất cao cấp có thể muốn lướt Phần I và II, và hẳn sẽ quan tâm nhất đến Phần III và IV.

</template>
</Parallel>

<Parallel>
<template #en>

In addition to this core readership, analysts and relatively technical project managers will also benefit from reading the book. Analysts can draw on the connection between model and design to make more effective contributions in the context of an Agile project. Analysts may also use some of the principles of strategic design to better focus and organize their work.

</template>
<template #vi>

Ngoài nhóm bạn đọc lõi ấy, analyst và quản lý dự án tương đối kỹ thuật cũng hưởng lợi khi đọc cuốn sách. Analyst có thể tận dụng mối liên giữa model và thiết kế để đóng góp hiệu quả hơn trong bối cảnh một dự án Agile. Analyst cũng có thể dùng vài nguyên tắc của thiết kế chiến lược để tập trung và tổ chức công việc của mình tốt hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Project managers should be interested in the emphasis on making a team more effective and more focused on designing software meaningful to business experts and users. And because strategic design decisions are interrelated with team organization and work styles, these design decisions necessarily involve the leadership of the project and have a major impact on the project's trajectory.

</template>
<template #vi>

Quản lý dự án hẳn nên quan tâm tới trọng tâm cuốn sách đặt vào việc làm cho đội ngũ hiệu quả hơn và tập trung hơn vào việc thiết kế phần mềm có ý nghĩa với chuyên gia nghiệp vụ và người dùng. Và vì các quyết định thiết kế chiến lược gắn chặt với tổ chức đội và phong cách làm việc, những quyết định thiết kế này tất yếu đụng đến lãnh đạo của dự án và tác động lớn tới quỹ đạo của dự án.

</template>
</Parallel>

<BiHeading anchor="preface-s6" en="A Domain-Driven Team" vi="Một đội ngũ domain-driven" />

<Parallel>
<template #en>

Although an individual developer who understands domain-driven design will gain valuable design techniques and perspective, the biggest gains come when a team joins together to apply a domaindriven design approach and to move the domain model to the project's center of discourse. By doing so, the team members will share a language that enriches their communication and keeps it connected to the software. They will produce a lucid implementation in step with a model, giving leverage to application development. They will share a map of how the design work of different teams relates, and they will systematically focus attention on the features that are most distinctive and valuable to the organization.

</template>
<template #vi>

Dù một lập trình viên đơn lẻ hiểu domain-driven design cũng sẽ thu được kỹ thuật và góc nhìn thiết kế giá trị, phần lợi lớn nhất chỉ đến khi cả đội cùng áp dụng cách tiếp cận domain-driven design và đưa domain model về vị trí trung tâm của mọi buổi thảo luận trong dự án. Làm vậy, các thành viên sẽ cùng chia sẻ một ngôn ngữ làm phong phú giao tiếp và giữ giao tiếp ấy gắn liền với phần mềm. Họ sẽ tạo ra một phần cài đặt sáng rõ, bước nhịp cùng model, trao đòn bẩy cho việc phát triển application. Họ sẽ cùng dùng một tấm bản đồ về việc thiết kế của các đội liên quan đến nhau ra sao, và sẽ tập trung một cách hệ thống vào những tính năng đặc sắc và giá trị nhất đối với tổ chức.

</template>
</Parallel>

<Parallel>
<template #en>

Domain-driven design is a difficult technical challenge that can pay off big, opening opportunities just when most software projects begin to ossify into legacy.

</template>
<template #vi>

Domain-driven design là một thử thách kỹ thuật khó nhằn nhưng có thể trả công rất lớn, mở ra cơ hội đúng vào lúc phần lớn dự án phần mềm bắt đầu hóa đá thành di sản.

</template>
</Parallel>
