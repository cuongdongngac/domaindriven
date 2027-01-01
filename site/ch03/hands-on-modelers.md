---
title: "HANDS-ON MODELERS"
description: "Người mô hình hóa trực tiếp (hands-on modelers)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Để lộ bộ xương: vì sao mô hình quan trọng với người dùng</span><span class=\"nav-en\">Letting the Bones Show: Why Models Matter to Users</span></span>"
  link: "/ch03/letting-the-bones-show-why-models-matter-to-users"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4: Cô lập tầng miền</span><span class=\"nav-en\">Chapter 4: Isolating the Domain</span></span>"
  link: "/ch04/chapter-intro"
---

<BiHeading anchor="hands-on-modelers" en="HANDS-ON MODELERS" vi="Người mô hình hóa trực tiếp (hands-on modelers)" />

<Parallel>
<template #en>

Manufacturing is a popular metaphor for software development. One inference from this metaphor: highly skilled engineers design; less skilled laborers assemble the products. This metaphor has messed up a lot of projects for one simple reason-software development is all design. All teams have specialized roles for members, but overseparation of responsibility for analysis, modeling, design, and programming interferes with MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Sản xuất là một ẩn dụ phổ biến cho phát triển phần mềm. Một suy luận từ ẩn dụ này: kỹ sư có tay nghề cao thì thiết kế; công nhân ít tay nghề hơn thì lắp ráp sản phẩm. Ẩn dụ này đã phá hỏng nhiều dự án vì một lý do đơn giản — phát triển phần mềm là thiết kế toàn bộ. Mọi nhóm đều có các vai trò chuyên biệt cho thành viên, nhưng sự phân tách quá mức trách nhiệm giữa phân tích, mô hình hóa, thiết kế và lập trình cản trở thiết kế hướng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

On one project, my job was to coordinate different application teams and help develop the domain model that would drive the design. But the management thought that modelers should be modeling, and that coding was a waste of those skills, so I was in effect forbidden to program or work on details with programmers.

</template>
<template #vi>

Trong một dự án, công việc của tôi là phối hợp các nhóm ứng dụng khác nhau và giúp phát triển domain model để dẫn dắt thiết kế. Nhưng ban quản lý cho rằng người mô hình hóa nên làm mô hình hóa, còn viết code là lãng phí kỹ năng đó, nên trên thực tế tôi bị cấm lập trình hay làm việc chi tiết cùng các lập trình viên.

</template>
</Parallel>

<Parallel>
<template #en>

Things seemed to be OK for a while. Working with domain experts and the development leads of the different teams, we crunched knowledge and refined a nice core model. But that model was never put to work, for two reasons.

</template>
<template #vi>

Mọi thứ có vẻ ổn trong một thời gian. Làm việc với các chuyên gia domain và trưởng nhóm phát triển của các nhóm khác nhau, chúng tôi chắt lọc tri thức và tinh chỉnh được một core model khá tốt. Nhưng model đó không bao giờ được đưa vào sử dụng, vì hai lý do.

</template>
</Parallel>

<Parallel>
<template #en>

First, some of the model's intent was lost in the handoff. The overall effect of a model can be very sensitive to details (as will be discussed in Parts II and III), and those details don't always come across in a UML diagram or a general discussion. If I could have rolled up my sleeves and worked with the other developers directly, providing some code to follow as examples, and providing some close support, the team could have taken up the abstractions of the model and run with them.

</template>
<template #vi>

Thứ nhất, một phần ý định của model bị mất trong quá trình bàn giao. Hiệu ứng tổng thể của một model có thể rất nhạy cảm với các chi tiết (như sẽ được thảo luận trong Phần II và III), và những chi tiết đó không phải lúc nào cũng truyền đạt được qua sơ đồ UML hay thảo luận chung chung. Nếu tôi có thể xắn tay áo và làm việc trực tiếp cùng các lập trình viên khác, cung cấp một số code làm ví dụ và hỗ trợ sát sao, nhóm có thể đã tiếp nhận các trừu tượng của model và triển khai chúng.

</template>
</Parallel>

<Parallel>
<template #en>

The other problem was the indirectness of feedback from the interaction of the model with the implementation and the technology. For example, certain aspects of the model turned out to be wildly inefficient on our technology platform, but the full implications didn't trickle back to me for months. Relatively minor changes could have fixed the problem, but by then it didn't matter. The developers were well on their way to writing software that did work-without the model, which had been reduced to a mere data structure, wherever it was still used at all. The developers had thrown the baby out with the bathwater, but what choice did they have? They could no longer risk being saddled with the dictates of the architect in the ivory tower.

</template>
<template #vi>

Vấn đề thứ hai là phản hồi từ sự tương tác của model với cài đặt và công nghệ đến với tôi rất gián tiếp. Chẳng hạn, một số khía cạnh của model hóa ra cực kỳ kém hiệu quả trên nền tảng công nghệ của chúng tôi, nhưng toàn bộ hệ quả đó không lan đến tai tôi mãi đến vài tháng sau. Những thay đổi tương đối nhỏ có thể đã khắc phục được vấn đề, nhưng lúc đó đã không còn quan trọng nữa. Các lập trình viên đã đi được một đoạn dài trong việc viết phần mềm hoạt động được — không cần model, vốn đã bị thu gọn thành một cấu trúc dữ liệu đơn thuần ở những nơi nó còn được dùng. Các lập trình viên đã vứt đứa trẻ theo nước tắm, nhưng họ còn có lựa chọn nào khác? Họ không thể tiếp tục mạo hiểm bị ràng buộc bởi những chỉ đạo của kiến trúc sư ngồi trong tháp ngà.

</template>
</Parallel>

<Parallel>
<template #en>

The initial circumstances of this project were about as favorable to a hands-off modeler as they ever are. I already had extensive hands-on experience with most of the technology used on the project. I had even led a small development team on the same project before my role changed, so I was familiar with the project's development process and programming environment. Even those factors were not enough to make me effective, given the separation of modeler from implementation.

</template>
<template #vi>

Hoàn cảnh ban đầu của dự án này là thuận lợi nhất có thể cho một người mô hình hóa đứng ngoài thực tế. Tôi đã có kinh nghiệm thực tế sâu rộng với hầu hết công nghệ dùng trong dự án. Tôi thậm chí đã từng dẫn dắt một nhóm phát triển nhỏ trong cùng dự án trước khi vai trò của tôi thay đổi, vì vậy tôi quen thuộc với quy trình phát triển và môi trường lập trình của dự án. Dù vậy, những yếu tố đó vẫn không đủ để tôi làm việc hiệu quả khi người mô hình hóa bị tách khỏi quá trình cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

If the people who write the code do not feel responsible for the model, or don't understand how to make the model work for an application, then the model has nothing to do with the software. If developers don't realize that changing code changes the model, then their refactoring will weaken the model rather than strengthen it. Meanwhile, when a modeler is separated from the implementation process, he or she never acquires, or quickly loses, a feel for the constraints of implementation. The basic constraint of MODEL-DRIVEN DESIGN-that the model supports an effective implementation and abstracts key domain knowledge-is half-gone, and the resulting models will be impractical. Finally, the knowledge and skills of experienced designers won't be transferred to other developers if the division of labor prevents the kind of collaboration that conveys the subtleties of coding a MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Nếu những người viết code không cảm thấy có trách nhiệm với model, hoặc không hiểu cách làm cho model hoạt động với ứng dụng, thì model không có liên quan gì đến phần mềm. Nếu lập trình viên không nhận ra rằng thay đổi code là thay đổi model, thì việc tái cấu trúc của họ sẽ làm suy yếu model thay vì củng cố nó. Trong khi đó, khi người mô hình hóa bị tách khỏi quá trình cài đặt, họ không bao giờ có được — hoặc nhanh chóng mất đi — cảm nhận về các ràng buộc của cài đặt. Ràng buộc cơ bản của thiết kế hướng mô hình — rằng model hỗ trợ một cài đặt hiệu quả và trừu tượng hóa tri thức domain chính — bị mất đi một nửa, và các model kết quả sẽ không thực tế. Cuối cùng, kiến thức và kỹ năng của các nhà thiết kế giàu kinh nghiệm sẽ không được truyền cho các lập trình viên khác nếu sự phân công lao động ngăn cản loại cộng tác truyền đạt được những sắc thái tinh tế của việc viết code trong một thiết kế hướng mô hình.

</template>
</Parallel>

<Parallel>
<template #en>

The need for HANDS-ON MODELERS does not mean that team members cannot have specialized roles. Every Agile process, including Extreme Programming, defines roles for team members, and other informal specializations tend to emerge naturally. The problem arises from separating two tasks that are coupled in a MODEL-DRIVEN DESIGN, modeling and implementation.

</template>
<template #vi>

Nhu cầu về những người mô hình hóa trực tiếp (HANDS-ON MODELERS) không có nghĩa là các thành viên nhóm không thể có vai trò chuyên biệt. Mọi quy trình Agile, kể cả Extreme Programming, đều định nghĩa các vai trò cho thành viên nhóm, và các chuyên môn hóa không chính thức khác cũng có xu hướng xuất hiện tự nhiên. Vấn đề nảy sinh từ việc tách rời hai nhiệm vụ gắn kết với nhau trong thiết kế hướng mô hình: mô hình hóa và cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

The effectiveness of an overall design is very sensitive to the quality and consistency of fine-grained design and implementation decisions. With a MODEL-DRIVEN DESIGN, a portion of the code is an expression of the model; changing that code changes the model. Programmers are modelers, whether anyone likes it or not. So it is better to set up the project so that the programmers do good modeling work.

</template>
<template #vi>

Hiệu quả của một thiết kế tổng thể rất nhạy cảm với chất lượng và tính nhất quán của các quyết định thiết kế và cài đặt ở cấp độ chi tiết. Trong thiết kế hướng mô hình, một phần code là biểu đạt của model; thay đổi code đó là thay đổi model. Lập trình viên là người mô hình hóa, dù ai thích hay không. Vì vậy, tốt hơn là thiết lập dự án sao cho các lập trình viên thực hiện tốt công việc mô hình hóa.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vì vậy:

</template>
</Parallel>

<Parallel>
<template #en>

Any technical person contributing to the model must spend some time touching the code, whatever primary role he or she plays on the project. Anyone responsible for changing code must learn to express a model through the code. Every developer must be involved in some level of discussion about the model and have contact with domain experts. Those who contribute in different ways must consciously engage those who touch the code in a dynamic exchange of model ideas through the UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Bất kỳ người kỹ thuật nào đóng góp vào model đều phải dành thời gian tiếp xúc với code, bất kể vai trò chính của họ trong dự án là gì. Bất kỳ ai chịu trách nhiệm thay đổi code phải học cách diễn đạt model qua code. Mọi lập trình viên phải tham gia ở một mức độ nào đó vào việc thảo luận về model và có tiếp xúc với chuyên gia domain. Những người đóng góp theo các cách khác nhau phải chủ động gắn kết với những người tiếp xúc code trong một quá trình trao đổi năng động về các ý tưởng model thông qua ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE).

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch03/misc-008.png" alt="illustration" />

<Parallel>
<template #en>

The sharp separation of modeling and programming doesn't work, yet large projects still need technical leaders who coordinate highlevel design and modeling and help work out the most difficult or most critical decisions. Part IV, "Strategic Design," deals with such decisions and should stimulate ideas for more productive ways to define the roles and responsibilities of high-level technical people.

</template>
<template #vi>

Sự phân tách rạch ròi giữa mô hình hóa và lập trình không hiệu quả, nhưng các dự án lớn vẫn cần các kỹ sư dẫn dắt kỹ thuật để phối hợp thiết kế và mô hình hóa cấp cao, giúp giải quyết các quyết định khó khăn hoặc quan trọng nhất. Phần IV, "Thiết kế chiến lược," đề cập đến những quyết định đó và nên kích thích các ý tưởng về những cách hiệu quả hơn để định nghĩa vai trò và trách nhiệm của những người kỹ thuật cấp cao.

</template>
</Parallel>

<Parallel>
<template #en>

Domain-driven design puts a model to work to solve problems for an application. Through knowledge crunching, a team distills a torrent of chaotic information into a practical model. A MODEL-DRIVEN DESIGN intimately connects the model and the implementation. The UBIQUITOUS LANGUAGE is the channel for all that information to flow between developers, domain experts, and the software.

</template>
<template #vi>

Domain-driven design đưa model vào làm việc để giải quyết các bài toán cho ứng dụng. Thông qua chắt lọc tri thức, một nhóm chắt lọc một dòng thông tin hỗn loạn thành một model thực tế. Thiết kế hướng mô hình kết nối chặt chẽ model với cài đặt. Ngôn ngữ phổ quát là kênh để toàn bộ thông tin đó lưu chuyển giữa lập trình viên, chuyên gia domain và phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

The result is software that provides rich functionality based on a fundamental understanding of the core domain.

</template>
<template #vi>

Kết quả là phần mềm cung cấp chức năng phong phú dựa trên sự hiểu biết sâu sắc về core domain.

</template>
</Parallel>

<Parallel>
<template #en>

As mentioned, success with MODEL-DRIVEN DESIGN is sensitive to detailed design decisions, which is the subject of the next several chapters.

</template>
<template #vi>

Như đã đề cập, thành công với thiết kế hướng mô hình rất nhạy cảm với các quyết định thiết kế chi tiết — đây là chủ đề của vài chương tiếp theo.

</template>
</Parallel>

<Parallel>
<template #en>

II The Building Blocks of a Model-Driven Design To keep a software implementation crisp and in lockstep with a model, in spite of messy realities, you must apply the best practices of modeling and design. This book is not an introduction to objectoriented design, nor does it propose radical design fundamentals. Domain-driven design shifts the emphasis of certain conventional ideas.

</template>
<template #vi>

**II — Các khối xây dựng của thiết kế hướng mô hình.** Để giữ cho cài đặt phần mềm gọn gàng và nhịp nhàng với model, bất chấp thực tế lộn xộn, bạn phải áp dụng các thực hành tốt nhất của mô hình hóa và thiết kế. Cuốn sách này không phải là phần giới thiệu về thiết kế hướng đối tượng, cũng không đề xuất các nền tảng thiết kế triệt để. Domain-driven design dịch chuyển trọng tâm của một số ý tưởng quy ước.

</template>
</Parallel>

<Parallel>
<template #en>

Certain kinds of decisions keep the model and implementation aligned with each other, each reinforcing the other's effectiveness. This alignment requires attention to the details of individual elements. Careful crafting at this small scale gives developers a steady platform from which to apply the modeling approaches of Parts III and IV.

</template>
<template #vi>

Những loại quyết định nhất định giữ cho model và cài đặt thẳng hàng với nhau, mỗi bên củng cố hiệu quả của bên kia. Sự thẳng hàng này đòi hỏi chú ý đến chi tiết của từng phần tử riêng lẻ. Việc xây dựng cẩn thận ở quy mô nhỏ này cung cấp cho lập trình viên một nền tảng vững chắc để áp dụng các cách tiếp cận mô hình hóa của Phần III và IV.

</template>
</Parallel>

<Parallel>
<template #en>

The design style in this book largely follows the principle of "responsibility-driven design," put forward in Wirfs-Brock et al. 1990 and updated in Wirfs-Brock 2003. It also draws heavily (especially in Part III) on the ideas of "design by contract" described in Meyer 1988. It is consistent with the general background of other widely held best practices of object-oriented design, which are described in such books as Larman 1998.

</template>
<template #vi>

Phong cách thiết kế trong cuốn sách này phần lớn theo nguyên tắc "thiết kế hướng trách nhiệm" (responsibility-driven design) được đề xuất trong Wirfs-Brock et al. 1990 và cập nhật trong Wirfs-Brock 2003. Nó cũng vay mượn nhiều (đặc biệt ở Phần III) từ các ý tưởng về "thiết kế theo hợp đồng" (design by contract) được mô tả trong Meyer 1988. Phong cách này nhất quán với nền tảng chung của các thực hành tốt nhất về thiết kế hướng đối tượng được mô tả trong các sách như Larman 1998.

</template>
</Parallel>

<Parallel>
<template #en>

As a project hits bumps, large or small, developers may find themselves in situations that make those principles seem inapplicable. To make the domain-driven design process resilient, developers need to understand how the well-known fundamentals support MODEL-DRIVEN DESIGN, so they can compromise without derailing.

</template>
<template #vi>

Khi một dự án gặp trở ngại, lớn hay nhỏ, các lập trình viên có thể thấy mình trong những tình huống khiến các nguyên tắc đó có vẻ không áp dụng được. Để làm cho quy trình domain-driven design có khả năng phục hồi, lập trình viên cần hiểu cách các nguyên tắc cơ bản nổi tiếng hỗ trợ thiết kế hướng mô hình, để họ có thể thỏa hiệp mà không lệch khỏi đường ray.

</template>
</Parallel>

<Parallel>
<template #en>

The material in the following three chapters is organized as a "pattern language" (see Appendix A), which will show how subtle model distinctions and design decisions affect the domain-driven design process.

</template>
<template #vi>

Nội dung trong ba chương tiếp theo được tổ chức như một "ngôn ngữ pattern" (xem Phụ lục A), sẽ cho thấy cách các phân biệt tinh tế trong model và các quyết định thiết kế ảnh hưởng đến quy trình domain-driven design.

</template>
</Parallel>

<Parallel>
<template #en>

The diagram on the top of the next page is a navigation map. It shows the patterns that will be presented in this section and a few of the ways they relate to each other.

</template>
<template #vi>

Sơ đồ ở đầu trang tiếp theo là bản đồ điều hướng. Nó hiển thị các pattern sẽ được trình bày trong phần này và một số cách chúng liên quan đến nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Sharing these standard patterns brings order to the design and makes it easier for team members to understand each other's work. Using standard patterns also adds to the UBIQUITOUS LANGUAGE, which all team members can use to discuss model and design decisions.

</template>
<template #vi>

Chia sẻ các pattern chuẩn này mang lại trật tự cho thiết kế và giúp các thành viên nhóm dễ hiểu công việc của nhau hơn. Sử dụng các pattern chuẩn cũng bổ sung vào ngôn ngữ phổ quát, mà tất cả thành viên nhóm có thể dùng để thảo luận về các quyết định model và thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

Developing a good domain model is an art. But the practical design and implementation of a model's individual elements can be relatively systematic. Isolating the domain design from the mass of other concerns in the software system will greatly clarify the design's connection to the model. Defining model elements according to certain distinctions sharpens their meanings. Following proven patterns for individual elements helps produce a model that is practical to implement.

</template>
<template #vi>

Phát triển một domain model tốt là một nghệ thuật. Nhưng thiết kế và cài đặt thực tế của các phần tử riêng lẻ trong model có thể tương đối có hệ thống. Cô lập thiết kế domain khỏi hàng loạt mối quan tâm khác trong hệ thống phần mềm sẽ làm rõ đáng kể kết nối giữa thiết kế và model. Định nghĩa các phần tử model theo những phân biệt nhất định làm sắc nét ý nghĩa của chúng. Tuân theo các pattern đã được kiểm chứng cho từng phần tử giúp tạo ra một model thực tế để cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

A navigation map of the language of MODEL-DRIVEN DESIGN

</template>
<template #vi>

Bản đồ điều hướng của ngôn ngữ thiết kế hướng mô hình

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch03/misc-009.png" alt="illustration" />

<Parallel>
<template #en>

Elaborate models can cut through complexity only if care is taken with the fundamentals, resulting in detailed elements that the team can confidently combine.

</template>
<template #vi>

Những model tinh vi chỉ có thể cắt qua sự phức tạp khi các nền tảng cơ bản được chú tâm, tạo ra các phần tử chi tiết mà nhóm có thể tự tin kết hợp với nhau.

</template>
</Parallel>
