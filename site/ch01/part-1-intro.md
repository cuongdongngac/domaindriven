---
title: "Part I: Putting the Domain Model to Work"
description: "Phần I: Đưa mô hình miền vào vận hành"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lời cảm ơn</span><span class=\"nav-en\">Acknowledgments</span></span>"
  link: "/ch00/acknowledgments"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 1: Chắt lọc tri thức</span><span class=\"nav-en\">Chapter 1: Crunching Knowledge</span></span>"
  link: "/ch01/chapter-intro"
---

<BiHeading :level="1" anchor="part-1-intro" en="Part I: Putting the Domain Model to Work" vi="Phần I: Đưa mô hình domain vào vận hành" />

<img class="fig-inline" src="/figs/ch01/misc-001.png" alt="illustration" />

<Parallel>
<template #en>

This eighteenth-century Chinese map represents the whole world. In the center and taking up most of the space is China, surrounded by perfunctory representations of other countries. This was a model of the world appropriate to that society, which had intentionally turned inward. The worldview that the map represents must not have been helpful in dealing with foreigners. Certainly it would not serve modern China at all. Maps are models, and every model represents some aspect of reality or an idea that is of interest. A model is a simplification. It is an interpretation of reality that abstracts the aspects relevant to solving the problem at hand and ignores extraneous detail.

</template>
<template #vi>

Tấm bản đồ Trung Hoa thế kỷ mười tám này mô tả cả thế giới. Ở trung tâm và chiếm gần hết mặt giấy là Trung Quốc, xung quanh là những phác thảo qua loa của các nước khác. Đó là một model của thế giới, phù hợp với xã hội đương thời — một xã hội đã chủ động khép kín. Thế giới quan mà tấm bản đồ thể hiện hẳn không giúp ích gì khi đối xử với người nước ngoài. Còn với nước Trung Quốc hiện đại thì nó càng vô dụng. Bản đồ vốn là model, và mọi model đều thể hiện một phương diện nào đó của thực tại hay một ý tưởng được quan tâm. Model là một sự giản lược. Đó là một cách diễn giải thực tại, trừu tượng hóa những phương diện liên quan đến việc giải bài toán trước mắt và bỏ qua chi tiết ngoại lệ.

</template>
</Parallel>

<Parallel>
<template #en>

Every software program relates to some activity or interest of its user. That subject area to which the user applies the program is the domain of the software. Some domains involve the physical world: The domain of an airline-booking program involves real people getting on real aircraft. Some domains are intangible: The domain of an accounting program is money and finance. Software domains usually have little to do with computers, though there are exceptions: The domain of a source-code control system is software development itself.

</template>
<template #vi>

Mọi chương trình phần mềm đều gắn với một hoạt động hay một mối quan tâm nào đó của người dùng. Chính vùng chủ đề mà người dùng áp dụng chương trình ấy là domain của phần mềm. Một số domain liên hệ tới thế giới vật lý: domain của một chương trình đặt vé máy bay là những con người thật bước lên những chiếc máy bay thật. Một số domain vô hình: domain của một chương trình kế toán là tiền tệ và tài chính. Domain của phần mềm thường ít liên quan đến máy tính, dù vẫn có ngoại lệ: domain của một hệ thống quản lý mã nguồn chính là phát triển phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

To create software that is valuably involved in users' activities, a development team must bring to bear a body of knowledge related to those activities. The breadth of knowledge required can be daunting. The volume and complexity of information can be overwhelming. Models are tools for grappling with this overload. A model is a selectively simplified and consciously structured form of knowledge. An appropriate model makes sense of information and focuses it on a problem.

</template>
<template #vi>

Muốn tạo phần mềm thực sự có giá trị trong hoạt động của người dùng, đội phát triển phải đem đến một khối tri thức liên quan tới những hoạt động ấy. Độ rộng tri thức cần có có thể ghê gớm. Khối lượng và độ phức tạp của thông tin có thể choáng ngợp. Model chính là công cụ để vật lộn với tình trạng quá tải ấy. Model là một hình thức tri thức được giản lược một cách chọn lọc và kết cấu một cách có chủ đích. Một model phù hợp khiến thông tin trở nên dễ hiểu và tập trung nó vào một bài toán.

</template>
</Parallel>

<Parallel>
<template #en>

A domain model is not a particular diagram; it is the idea that the diagram is intended to convey. It is not just the knowledge in a domain expert's head; it is a rigorously organized and selective abstraction of that knowledge. A diagram can represent and communicate a model, as can carefully written code, as can an English sentence.

</template>
<template #vi>

Một domain model không phải là một tấm sơ đồ cụ thể nào; nó là ý tưởng mà tấm sơ đồ ấy nhằm truyền đạt. Nó cũng không chỉ là kho tri thức trong đầu một chuyên gia domain; nó là một trừu tượng hóa có chọn lọc và được tổ chức chặt chẽ của chính kho tri thức ấy. Một tấm sơ đồ có thể đại diện và truyền đạt một model, cũng như code được viết cẩn thận, cũng như một câu tiếng Anh.

</template>
</Parallel>

<Parallel>
<template #en>

Domain modeling is not a matter of making as "realistic" a model as possible. Even in a domain of tangible real-world things, our model is an artificial creation. Nor is it just the construction of a software mechanism that gives the necessary results. It is more like moviemaking, loosely representing reality to a particular purpose. Even a documentary film does not show unedited real life. Just as a moviemaker selects aspects of experience and presents them in an idiosyncratic way to tell a story or make a point, a domain modeler chooses a particular model for its utility.

</template>
<template #vi>

Mô hình hóa domain không phải là chuyện dựng model "thực" nhất có thể. Ngay cả trong một domain toàn thứ hữu hình của thế giới thực, model của chúng ta vẫn là một sáng tạo nhân tạo. Nó cũng đâu phải chỉ là việc dựng một cơ chế phần mềm cho ra kết quả cần thiết. Nó giống điện ảnh hơn — thể hiện thực tại một cách tương đối gợi mở vì một mục đích riêng. Ngay cả phim tài liệu cũng không trình chiếu đời sống thực chưa cắt ghép. Cũng như nhà làm phim chọn lựa những phương diện của trải nghiệm rồi trình bày theo lối riêng để kể một câu chuyện hay nêu một thông điệp, người mô hình hóa domain chọn một model riêng vì tính hữu dụng của nó.

</template>
</Parallel>

<BiHeading anchor="part-i-putting-the-domain-model-to-work-s1" en="The Utility of a Model in Domain-Driven Design" vi="Tiện ích của model trong domain-driven design" />

<Parallel>
<template #en>

In domain-driven design, three basic uses determine the choice of a model.

</template>
<template #vi>

Trong domain-driven design, ba cách dùng cơ bản quyết định việc chọn một model.

</template>
</Parallel>

<Parallel>
<template #en>

1. The model and the heart of the design shape each other. It is the intimate link between the model and the implementation that makes the model relevant and ensures that the analysis that went into it applies to the final product, a running program. This binding of model and implementation also helps during maintenance and continuing development, because the code can be interpreted based on understanding the model. (See Chapter 3.)

</template>
<template #vi>

1. Model và trái tim của thiết kế hun đúc lẫn nhau. Chính mối gắn mật thiết giữa model và phần cài đặt khiến model có ý nghĩa thực tiễn, đồng thời bảo đảm phần phân tích đổ vào nó được áp dụng cho sản phẩm cuối cùng — một chương trình chạy được. Sự trói buộc model với cài đặt còn giúp trong duy trì và phát triển liên tục, vì có thể đọc code dựa trên hiểu biết về model. (Xem Chương 3.)

</template>
</Parallel>

<Parallel>
<template #en>

2. The model is the backbone of a language used by all team members. Because of the binding of model and implementation, developers can talk about the program in this language. They can communicate with domain experts without translation. And because the language is based on the model, our natural linguistic abilities can be turned to refining the model itself. (See Chapter 2.)
3. The model is distilled knowledge. The model is the team's agreedupon way of structuring domain knowledge and distinguishing the elements of most interest. A model captures how we choose to think about the domain as we select terms, break down concepts, and relate them. The shared language allows developers and domain experts to collaborate effectively as they wrestle information into this form. The binding of model and implementation makes experience with early versions of the software applicable as feedback into the modeling process. (See Chapter 1.)

</template>
<template #vi>

2. Model là xương sống của một ngôn ngữ dùng chung cho mọi thành viên đội. Nhờ model bị trói với phần cài đặt, lập trình viên có thể nói về chương trình bằng chính ngôn ngữ này. Họ giao tiếp với chuyên gia domain mà không cần phiên dịch. Và vì ngôn ngữ này dựa trên model, năng lực ngôn ngữ tự nhiên của chúng ta có thể được mời vào việc tinh chỉnh chính model. (Xem Chương 2.)
3. Model là tri thức đã được chưng cất (distillation). Model là cách mà cả đội đã thống nhất để kết cấu tri thức domain và làm nổi bật những phần tử đáng quan tâm nhất. Một model chụp lại cách chúng ta chọn nghĩ về domain khi chọn từ ngữ, bóc tách khái niệm và đặt quan hệ giữa chúng. Ngôn ngữ dùng chung ấy cho phép lập trình viên và chuyên gia domain cộng tác hiệu quả khi lôi thông tin vào khuôn dạng này. Sự trói buộc model với cài đặt biến trải nghiệm với các phiên bản sớm của phần mềm thành phản hồi đổ về tiến trình mô hình hóa. (Xem Chương 1.)

</template>
</Parallel>

<Parallel>
<template #en>

The next three chapters set out to examine the meaning and value of each of these contributions in turn, and the ways they are intertwined. Using a model in these ways can support the development of software with rich functionality that would otherwise take a massive investment of ad hoc development.

</template>
<template #vi>

Ba chương kế tiếp lần lượt xét ý nghĩa và giá trị của từng đóng góp ấy, cùng những cách chúng quấn lấy nhau. Dùng model theo những cách này có thể tiếp sức cho việc phát triển phần mềm giàu chức năng — thứ nếu không sẽ đòi hỏi một khoản đầu tư khổng lồ cho phát triển chắp vá.

</template>
</Parallel>

<BiHeading anchor="part-i-putting-the-domain-model-to-work-s2" en="The Heart of Software" vi="Trái tim của phần mềm" />

<Parallel>
<template #en>

The heart of software is its ability to solve domain-related problems for its user. All other features, vital though they may be, support this basic purpose. When the domain is complex, this is a difficult task, calling for the concentrated effort of talented and skilled people. Developers have to steep themselves in the domain to build up knowledge of the business. They must hone their modeling skills and master domain design.

</template>
<template #vi>

Trái tim của phần mềm là khả năng giải các bài toán thuộc về domain cho người dùng. Mọi tính năng khác, dù thiết yếu đến đâu, cũng chỉ nâng đỡ mục đích căn bản này. Khi domain phức tạp, đây là nhiệm vụ khó, đòi hỏi nỗ lực tập trung của những người có tài và có nghề. Lập trình viên phải ngâm mình vào domain để tích lũy tri thức nghiệp vụ. Họ phải mài giũa kỹ năng mô hình hóa và làm chủ thiết kế domain.

</template>
</Parallel>

<Parallel>
<template #en>

Yet these are not the priorities on most software projects. Most talented developers do not have much interest in learning about the specific domain in which they are working, much less making a major commitment to expand their domain-modeling skills. Technical people enjoy quantifiable problems that exercise their technical skills. Domain work is messy and demands a lot of complicated new knowledge that doesn't seem to add to a computer scientist's capabilities.

</template>
<template #vi>

Thế nhưng trên phần lớn dự án phần mềm, đây lại không phải thứ tự ưu tiên. Đa số lập trình viên tài năng không mấy hứng thú học về domain cụ thể nơi họ làm việc, càng chẳng muốn cam kết lớn để mở rộng kỹ năng mô hình hóa domain. Người kỹ thuật chuộng những bài toán đo đếm được, đúng sở trường kỹ thuật của họ. Công việc domain thì lộn xộn, đòi hỏi rất nhiều tri thức mới phức tạp mà tưởng chừng chẳng cộng thêm gì vào năng lực của một nhà khoa học máy tính.

</template>
</Parallel>

<Parallel>
<template #en>

Instead, the technical talent goes to work on elaborate frameworks, trying to solve domain problems with technology. Learning about and modeling the domain is left to others. Complexity in the heart of software has to be tackled head-on. To do otherwise is to risk irrelevance.

</template>
<template #vi>

Thay vào đó, nhân tài kỹ thuật đổ vào những framework cầu kỳ, cố giải bài toán domain bằng công nghệ. Việc học và mô hình hóa domain bị bỏ lại cho người khác. Độ phức tạp nằm ở trái tim phần mềm buộc phải đối đầu trực diện. Làm khác đi là chấp nhận rủi ro trở nên lạc hậu.

</template>
</Parallel>

<Parallel>
<template #en>

In a TV talk show interview, comedian John Cleese told a story of an event during the filming of Monty Python and the Holy Grail. They had been shooting a particular scene over and over, but somehow it wasn't funny. Finally, he took a break and consulted with fellow comedian Michael Palin (the other actor in the scene), and they came up with a slight variation. They shot one more take, and it turned out funny, so they called it a day.

</template>
<template #vi>

Trong một buổi phỏng vấn trên talk show truyền hình, danh hài John Cleese kể lại một chuyện xảy ra khi quay *Monty Python and the Holy Grail*. Họ đã quay đi quay lại một cảnh mà sao vẫn không buồn cười. Cuối cùng, anh nghỉ giải lao, bàn với người đồng diễn kiêm danh hài Michael Palin (diễn viên còn lại trong cảnh ấy), và hai người nghĩ ra một biến tấu nhỏ. Họ quay thêm một take nữa, kết quả rất buồn cười, nên mọi người điểm danh kết thúc ngày.

</template>
</Parallel>

<Parallel>
<template #en>

The next morning, Cleese was looking at the rough cut the film editor had put together of the previous day's work. Coming to the scene they had struggled with, Cleese found that it wasn't funny; one of the earlier takes had been used.

</template>
<template #vi>

Sáng hôm sau, Cleese xem bản dựng thô của ngày quay trước do biên tập viên ghép lại. Đến cảnh mà cả đoàn đã vật lộn, Cleese thấy nó không buồn cười; người ta đã dùng một take từ những lần quay trước.

</template>
</Parallel>

<Parallel>
<template #en>

He asked the film editor why he hadn't used the last take, as directed. "Couldn't use it. Someone walked in-shot," the editor replied. Cleese watched the scene again, and then again. Still he could see nothing wrong. Finally, the editor stopped the film and pointed out a coat sleeve that was visible for a moment at the edge of the picture.

</template>
<template #vi>

Anh hỏi biên tập viên vì sao không dùng take cuối cùng như đã dặn. "Không dùng được. Có người đi vào khung hình," vị biên tập trả lời. Cleese xem lại cảnh ấy một lần, rồi lại một lần nữa. Vẫn chẳng thấy gì sai. Cuối cùng, biên tập viên dừng phim và chỉ ra một vạt tay áo lóe lên thoáng chốc ở rìa khung hình.

</template>
</Parallel>

<Parallel>
<template #en>

The film editor was focused on the precise execution of his own specialty. He was concerned that other film editors who saw the movie would judge his work based on its technical perfection. In the process, the heart of the scene had been lost ("The Late Late Show with Craig Kilborn," CBS, September 2001).

</template>
<template #vi>

Vị biên tập viên chỉ tập trung vào sự thực thi chính xác của chuyên môn riêng mình. Anh ta lo rằng những biên tập viên khác xem bộ phim sẽ phán xét công việc của anh theo độ hoàn mỹ kỹ thuật. Trong quá trình ấy, trái tim của cảnh quay đã bị đánh mất ("The Late Late Show with Craig Kilborn," CBS, tháng 9 năm 2001).

</template>
</Parallel>

<Parallel>
<template #en>

Fortunately, the funny scene was restored by a director who understood comedy. In just the same way, leaders within a team who understand the centrality of the domain can put their software project back on course when development of a model that reflects deep understanding gets lost in the shuffle.

</template>
<template #vi>

May thay, cảnh buồn cười đã được một đạo diễn hiểu tiếng cười khôi phục lại. Cũng y hệt như thế, những người dẫn đầu trong đội hiểu được vị trí trung tâm của domain có thể đưa dự án phần mềm về đúng quỹ đạo mỗi khi việc phát triển một model phản ánh hiểu biết sâu bị loạn trong guồng quay công việc.

</template>
</Parallel>

<Parallel>
<template #en>

This book will show that domain development holds opportunities to cultivate very sophisticated design skills. The messiness of most software domains is actually an interesting technical challenge. In fact, in many scientific disciplines, "complexity" is one of the most exciting current topics, as researchers attempt to tackle the messiness of the real world. A software developer has that same prospect when facing a complicated domain that has never been formalized. Creating a lucid model that cuts through that complexity is exciting.

</template>
<template #vi>

Cuốn sách sẽ cho thấy phát triển domain chứa đựng cơ hội rèn những kỹ năng thiết kế rất tinh tế. Tính lộn xộn của phần lớn domain phần mềm thực ra là một thử thách kỹ thuật thú vị. Thật vậy, trong nhiều ngành khoa học, "độ phức tạp" là một trong những chủ đề sôi động nhất hiện nay, khi các nhà nghiên cứu cố gắng đối phó với sự lộn xộn của thế giới thực. Lập trình viên phần mềm cũng có viễn cảnh y hệt khi đối mặt một domain phức tạp chưa từng được hình thức hóa. Tạo ra một model sáng rõ chọc thủng độ phức tạp ấy là điều đầy hứng khởi.

</template>
</Parallel>

<Parallel>
<template #en>

There are systematic ways of thinking that developers can employ to search for insight and produce effective models. There are design techniques that can bring order to a sprawling software application. Cultivation of these skills makes a developer much more valuable, even in an initially unfamiliar domain.

</template>
<template #vi>

Tồn tại những lối tư duy hệ thống mà lập trình viên có thể vận dụng để tìm kiếm ánh sáng và tạo ra model hiệu quả. Tồn tại những kỹ thuật thiết kế có thể đem trật tự về cho một application phần mềm lan tràn. Việc rèn những kỹ năng này khiến lập trình viên đáng giá hơn hẳn, ngay cả trong một domain ban đầu còn xa lạ.

</template>
</Parallel>
