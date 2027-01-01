---
title: "Documents and Diagrams"
description: "Tài liệu và sơ đồ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một đội ngũ, một ngôn ngữ</span><span class=\"nav-en\">One Team, One Language</span></span>"
  link: "/ch02/one-team-one-language"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu thiết kế dạng văn bản</span><span class=\"nav-en\">Written Design Documents</span></span>"
  link: "/ch02/written-design-documents"
---

<BiHeading anchor="documents-and-diagrams" en="Documents and Diagrams" vi="Tài liệu và sơ đồ" />

<Parallel>
<template #en>

Whenever I'm in a meeting discussing a software design, I can hardly function without drawing on a whiteboard or sketchpad. A good part of what I draw is UML diagrams, mostly class diagrams or objectinteractions.

</template>
<template #vi>

Bất cứ khi nào dự họp bàn về thiết kế phần mềm, tôi gần như không làm việc nổi nếu thiếu chỗ để vẽ lên bảng trắng hay sổ phác. Một phần kha khá trong số tôi vẽ là sơ đồ UML, chủ yếu là sơ đồ lớp hoặc tương tác đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Some people are naturally visual, and diagrams help people grasp certain kinds of information. UML diagrams are pretty good at communicating relationships between objects, and they are fair at showing interactions. But they do not convey the conceptual definitions of those objects. In a meeting, I would flesh out those meanings in speech as I sketched the diagram, or they would emerge in a dialog with other participants.

</template>
<template #vi>

Một số người vốn tư duy bằng mắt, và sơ đồ giúp người ta nắm chắc một số loại thông tin. Sơ đồ UML giao tiếp khá tốt về quan hệ giữa các đối tượng, và tạm ổn khi thể hiện tương tác. Nhưng chúng không chuyển được định nghĩa khái niệm của các đối tượng ấy. Trong buổi họp, tôi sẽ làm đầy những nghĩa ấy bằng lời trong lúc tay phác sơ đồ, hoặc chúng sẽ lộ ra trong đối thoại với những người tham dự khác.

</template>
</Parallel>

<Parallel>
<template #en>

Simple, informal UML diagrams can anchor a discussion. Sketch a diagram of three to five objects central to the issue at hand, and everyone can stay focused. Everyone will share a view of the relationships between the objects and, significantly, the objects' names. The spoken discussion can be more effective with this aid. A diagram can be changed as people try different thought experiments, and the sketch will take on some of the fluidity of spoken words, a true part of the discussion. After all, UML stands for Unified Modeling Language.

</template>
<template #vi>

Sơ đồ UML đơn giản, phi chính thức có thể làm điểm tựa cho một buổi thảo luận. Phác một sơ đồ gồm ba đến năm đối tượng trung tâm của vấn đề trước mắt, mọi người giữ được trọng tâm. Mọi người sẽ cùng chia sẻ một cách nhìn về quan hệ giữa các đối tượng và, điều hệ trọng, về tên các đối tượng ấy. Cuộc bàn bằng lời có thể hiệu quả hơn với vật chống này. Sơ đồ có thể bị đổi đi khi người ta thử các thí nghiệm tư duy khác nhau, và nét phác sẽ thấm một phần tính chảy của lời nói, trở thành một phần thật của thảo luận. Rốt cuộc, UML viết tắt của Unified Modeling Language — Ngôn ngữ mô hình hóa thống nhất.

</template>
</Parallel>

<Parallel>
<template #en>

The trouble comes when people feel compelled to convey the whole model or design through UML. A lot of object model diagrams are too complete and, simultaneously, leave too much out. They are too complete because people feel they have to put all the objects that they are going to code into a modeling tool. With all that detail, no one can see the forest for the trees.

</template>
<template #vi>

Rắc rối đến khi người ta thấy buộc phải chuyển trọn model hay thiết kế qua UML. Biết bao sơ đồ model đối tượng quá đầy, và đồng thời lại bỏ sót quá nhiều. Quá đầy, vì người ta thấy phải nhét mọi đối tượng định code vào một công cụ mô hình hóa. Ngập trong chừng ấy chi tiết, chẳng còn ai thấy rừng vì chỉ thấy cây.

</template>
</Parallel>

<Parallel>
<template #en>

Yet in spite of all that detail, the attributes and relationships are only half the story of an object model. The behavior of those objects and the constraints on them are not so easily illustrated. Object interaction diagrams can illustrate some tricky hotspots in the design, but the bulk of the interactions can't be shown that way. It is just too much work, both to create the diagrams and to read them. And an interaction diagram can still only imply the purpose behind the model. To include constraints and assertions, UML falls back on text, placed in little brackets, inserted into the diagram.

</template>
<template #vi>

Thế nhưng dù nhiêu ấy chi tiết, thuộc tính và quan hệ mới chỉ là nửa câu chuyện của một model đối tượng. Hành vi của các đối tượng và các ràng buộc lên chúng không dễ minh họa như vậy. Sơ đồ tương tác đối tượng có thể vẽ được vài điểm nóng hiểm hóc trong thiết kế, nhưng khối lượng tương tác thì không thể trình bày theo lối đó. Vừa quá tốn công tạo sơ đồ, vừa quá tốn công đọc. Và một sơ đồ tương tác vẫn chỉ ngầm định được dụng ý nằm sau model. Muốn chứa ràng buộc và assertion, UML đành quay về chữ, đặt trong ngoặc nhỏ, chèn vào sơ đồ.

</template>
</Parallel>

<Parallel>
<template #en>

The behavioral responsibilities of an object can be hinted at through operation names, and they can be implicitly demonstrated with object interaction (or sequence) diagrams, but they cannot be stated. So, this task falls to supplemental text or conversation. In other words, a UML diagram cannot convey two of the most important aspects of a model: the meaning of the concepts it represents, and what the objects are meant to do. This needn't trouble us, though, because careful use of English (or Spanish, or whatever) can fill this role pretty well.

</template>
<template #vi>

Trách nhiệm hành vi của một đối tượng có thể được gợi lên qua tên thao tác, và có thể được ngầm minh chứng bằng sơ đồ tương tác (hoặc tuần tự) đối tượng, nhưng không thể được phát biểu. Nhiệm vụ ấy rơi vào chữ bổ sung hoặc cuộc trò chuyện. Nói cách khác, một sơ đồ UML không chuyển nổi hai trong những phương diện quan trọng nhất của model: nghĩa của các khái niệm nó đại diện, và các đối tượng ấy sinh ra để làm gì. Tuy vậy điều này chẳng đáng lo, vì tiếng Anh cẩn thận (hay tiếng Tây Ban Nha, hay bất kỳ thứ gì) gánh vai trò này khá ổn.

</template>
</Parallel>

<Parallel>
<template #en>

Nor is UML a very satisfying programming language. Every attempt I've seen to use the code-generation capabilities of the modeling tools has been counterproductive. If you are constrained by the capabilities of UML, you will often have to leave out the most crucial part of the model because it is some rule that doesn't fit into a boxand-line diagram. And, of course, a code generator cannot make use of those textual annotations. If you do use some technology that allows executable programs to be written in a UML-like diagramming language, then the UML diagram is reduced to merely another way to view the program itself, and the very meaning of "model" is lost. If you use UML as your implementation language, you will still need other means of communicating the uncluttered model.

</template>
<template #vi>

UML cũng đâu phải một ngôn ngữ lập trình khiến ai vừa lòng. Mọi nỗ lực tôi từng thấy nhằm dùng khả năng sinh code của các công cụ mô hình hóa đều phản tác dụng. Nếu bạn bị khép trong năng lực của UML, bạn sẽ thường phải bỏ ra phần quyết định nhất của model, vì nó là một quy tắc nào đó không nhét vừa khuôn hộp-và-đường-nối. Và dĩ nhiên, bộ sinh code không dùng được những chú thích chữ ấy. Nếu bạn dùng một công nghệ cho phép viết chương trình chạy được bằng một ngôn ngữ sơ đồ na ná UML, thì sơ đồ UML bị hạ cấp thành chỉ còn một cách khác để nhìn chính chương trình, và nghĩa của chữ "model" mất ngay. Dùng UML làm ngôn ngữ cài đặt, bạn vẫn cần phương tiện khác để truyền đạt model chưa bị che rối.

</template>
</Parallel>

<Parallel>
<template #en>

Diagrams are a means of communication and explanation, and they facilitate brainstorming. They serve these ends best if they are minimal. Comprehensive diagrams of the entire object model fail to communicate or explain; they overwhelm the reader with detail and they lack meaning. This leads us away from the all-encompassing object model diagram, or even the all-encompassing database repository of UML. It leads us toward simplified diagrams of conceptually important parts of the object model that are essential to understanding the design. The diagrams in this book are typical of those I use on projects. They simplify, they explain, and they even incorporate a bit of nonstandard notation when it clarifies their point. They show design constraints, but they are not design specifications in every detail. They represent the skeletons of ideas.

</template>
<template #vi>

Sơ đồ là phương tiện giao tiếp và giải thích, và chúng tiếp sức cho brainstorm. Chúng phục vụ các mục đích ấy tốt nhất khi ở mức tối thiểu. Những sơ đồ toàn diện của cả model đối tượng thất bại trong giao tiếp lẫn giải thích; chúng nhấn chìm người đọc trong chi tiết và chúng thiếu nghĩa. Điều này kéo chúng ta rời khỏi tấm sơ đồ model đối tượng bao trùm, thậm chí cả kho dữ liệu UML bao trùm. Nó kéo chúng ta về phía những sơ đồ giản lược của những phần khái niệm quan trọng của model đối tượng — phần thiết yếu để hiểu thiết kế. Các sơ đồ trong sách này là kiểu tôi thường dùng trên dự án. Chúng giản lược, chúng giải thích, và thậm chí còn trộn chút ký hiệu không chuẩn khi điều đó làm sáng luận điểm. Chúng thể hiện ràng buộc thiết kế, nhưng không phải bản đặc tả thiết kế đến từng chi tiết. Chúng đại diện bộ xương của các ý tưởng.

</template>
</Parallel>

<Parallel>
<template #en>

The vital detail about the design is captured in the code. A wellwritten implementation should be transparent, revealing the model underlying it. (Making sure that this happens is the subject of the next chapter and much of the rest of this book.) Supplemental diagrams and documents can guide people's attention to the central points. Natural language discussion can fill in the nuances of meaning. This is why I prefer to turn things inside out from the way a typical UML diagram handles them. Rather than a diagram annotated with text, I write a text document illustrated with selective and simplified diagrams.

</template>
<template #vi>

Chi tiết sống còn về thiết kế được bắt giữ trong code. Một phần cài đặt viết tốt phải trong suốt, hé lộ model nằm dưới nó. (Việc bảo đảm điều này xảy ra là chủ đề của chương kế tiếp và phần lớn còn lại của cuốn sách.) Sơ đồ và tài liệu bổ sung có thể dẫn ánh nhìn con người về những điểm trung tâm. Thảo luận bằng ngôn ngữ tự nhiên lấp đầy những sắc thái nghĩa. Vì thế tôi thích lật trái chiều với cách một tấm sơ đồ UML điển hình xử lý: thay vì một sơ đồ kèm chữ chú, tôi viết một tài liệu chữ được minh họa bằng những sơ đồ chọn lọc và giản dị.

</template>
</Parallel>

<Parallel>
<template #en>

Always remember that the model is not the diagram. The diagram's purpose is to help communicate and explain the model. The code can serve as a repository of the details of the design. Well-written Java is as expressive as UML in its way. Carefully selected and constructed diagrams can serve to focus attention and aid navigation if they are not obscured by a compulsion to represent the model or design completely.

</template>
<template #vi>

Luôn nhớ rằng model không phải là sơ đồ. Mục đích của sơ đồ là giúp giao tiếp và giải thích model. Code có thể làm kho chứa chi tiết của thiết kế. Java viết tốt cũng giàu diễn đạt như UML theo cách riêng của nó. Những sơ đồ được chọn lọc và dựng cẩn thận có thể giữ trọng tâm và đỡ việc định hướng, với điều kiện chúng không bị che mờ bởi ám ảnh phải đại diện model hay thiết kế một cách trọn vẹn.

</template>
</Parallel>
