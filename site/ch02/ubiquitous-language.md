---
title: "UBIQUITOUS LANGUAGE"
description: "Ngôn ngữ phổ quát (ubiquitous language)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2: Giao tiếp và việc sử dụng ngôn ngữ</span><span class=\"nav-en\">Chapter 2: Communication and the Use of Language</span></span>"
  link: "/ch02/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình hóa thành lời</span><span class=\"nav-en\">Modeling Out Loud</span></span>"
  link: "/ch02/modeling-out-loud"
---

<BiHeading anchor="ubiquitous-language" en="UBIQUITOUS LANGUAGE" vi="Ngôn ngữ phổ quát (ubiquitous language)" />

<Parallel>
<template #en>

For first you write a sentence, And then you chop it small; Then mix the bits, and sort them out Just as they chance to fall: The order of the phrases makes No difference at all. -Lewis Carroll, "Poeta Fit, Non Nascitur"

</template>
<template #vi>

Trước hết cứ viết trọn một câu, Rồi băm nhỏ nó ra; Trộn các mảnh lại, rồi sắp tùy hứng Chúng rơi xuống thế nào: Thứ tự các cụm từ chẳng làm Nên khác biệt gì cả. — Lewis Carroll, "Poeta Fit, Non Nascitur"

</template>
</Parallel>

<Parallel>
<template #en>

To create a supple, knowledge-rich design calls for a versatile, shared team language, and a lively experimentation with language that seldom happens on software projects.

</template>
<template #vi>

Muốn tạo một thiết kế mềm dẻo và giàu tri thức thì cần một ngôn ngữ đội ngũ đa dụng và dùng chung, cùng một sự thí nghiệm sinh động với ngôn ngữ — thứ hiếm khi xảy ra trên các dự án phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

Domain experts have limited understanding of the technical jargon of software development, but they use the jargon of their field -probably in various flavors. Developers, on the other hand, may understand and discuss the system in descriptive, functional terms, devoid of the meaning carried by the experts' language. Or developers may create abstractions that support their design but are not understood by the domain experts. Developers working on different parts of the problem work out their own design concepts and ways of describing the domain.

</template>
<template #vi>

Chuyên gia domain hiểu có hạn về biệt ngữ kỹ thuật của phát triển phần mềm, nhưng họ dùng biệt ngữ của lĩnh vực mình — có lẽ dưới nhiều hương vị khác nhau. Lập trình viên, mặt kia, có thể hiểu và bàn hệ thống bằng ngôn ngữ mô tả mang tính chức năng, không mang nghĩa mà lời của chuyên gia chở theo. Hoặc lập trình viên tạo các phép trừu tượng nâng đỡ thiết kế của họ nhưng chuyên gia domain không hiểu nổi. Các lập trình viên làm những phần khác nhau của bài toán tự nghĩ ra khái niệm thiết kế và cách mô tả domain riêng của mình.

</template>
</Parallel>

<Parallel>
<template #en>

Across this linguistic divide, the domain experts vaguely describe what they want. Developers, struggling to understand a domain new to them, vaguely understand. A few members of the team manage to become bilingual, but they become bottlenecks of information flow, and their translations are inexact.

</template>
<template #vi>

Bên kia ranh giới ngôn ngữ ấy, chuyên gia domain mô tả mơ hồ điều họ muốn. Lập trình viên, chật vật hiểu một domain còn mới mẻ, cũng hiểu một cách mơ hồ. Vài thành viên đội cố trở thành song ngữ, nhưng họ hóa nút thắt của dòng thông tin, và các bản phiên dịch của họ thiếu chính xác.

</template>
</Parallel>

<Parallel>
<template #en>

On a project without a common language, developers have to translate for domain experts. Domain experts translate between developers and still other domain experts. Developers even translate for each other. Translation muddles model concepts, which leads to destructive refactoring of code. The indirectness of communication conceals the formation of schisms-different team members use terms differently but don't realize it. This leads to unreliable software that doesn't fit together (see Chapter 14). The effort of translation prevents the interplay of knowledge and ideas that lead to deep model insights.

</template>
<template #vi>

Trên dự án thiếu ngôn ngữ chung, lập trình viên buộc phải phiên dịch cho chuyên gia domain. Chuyên gia domain phiên dịch giữa lập trình viên với những chuyên gia domain khác nữa. Lập trình viên thậm chí còn phiên dịch cho nhau. Phiên dịch làm đục các khái niệm model, dẫn tới những đợt tái cấu trúc code phá hoại. Sự gián tiếp của giao tiếp che giấu sự hình thành các mối rạn nứt — những thành viên khác nhau của đội dùng thuật ngữ khác nhau mà chẳng ai biết. Điều này dẫn tới phần mềm thiếu tin cậy và không khớp nhau (xem Chương 14). Công sức phiên dịch ngăn trở sự cộng hưởng giữa tri thức và ý tưởng — thứ dẫn tới những hiểu biết sâu về model.

</template>
</Parallel>

<Parallel>
<template #en>

A project faces serious problems when its language is fractured. Domain experts use their jargon while technical team members have their own language tuned for discussing the domain in terms of design.

</template>
<template #vi>

Một dự án đương đầu với vấn đề nghiêm trọng khi ngôn ngữ của nó bị nứt vỡ. Chuyên gia domain dùng biệt ngữ của họ, trong khi các thành viên kỹ thuật có một ngôn ngữ riêng được tinh chỉnh để bàn domain theo lối thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

The terminology of day-to-day discussions is disconnected from the terminology embedded in the code (ultimately the most important product of a software project). And even the same person uses different language in speech and in writing, so that the most incisive expressions of the domain often emerge in a transient form that is never captured in the code or even in writing.

</template>
<template #vi>

Thuật ngữ của những bàn luận ngày này qua ngày khác đứt nối khỏi thuật ngữ nhúng trong code (rốt cuộc, đây mới là sản phẩm quan trọng nhất của một dự án phần mềm). Và ngay cả một người cũng dùng ngôn ngữ khác nhau khi nói và khi viết, khiến những diễn đạt sắc bén nhất về domain thường xuất hiện dưới một hình thái thoáng qua, chưa bao giờ được bắt giữ trong code, kể cả trong văn bản.

</template>
</Parallel>

<Parallel>
<template #en>

Translation blunts communication and makes knowledge crunching anemic.

</template>
<template #vi>

Phiên dịch làm cùn giao tiếp và khiến việc chắt lọc tri thức thiếu máu.

</template>
</Parallel>

<Parallel>
<template #en>

**Yet none of these dialects can be a common language because none serves all needs.**

</template>
<template #vi>

**Thế nhưng không phương ngữ nào trong số ấy làm được ngôn ngữ chung, vì không cái nào phục vụ đủ mọi nhu cầu.**

</template>
</Parallel>

<Parallel>
<template #en>

The overhead cost of all the translation, plus the risk of misunderstanding, is just too high. A project needs a common language that is more robust than the lowest common denominator. With a conscious effort by the team, the domain model can provide the backbone for that common language, while connecting team communication to the software implementation. That language can be ubiquitous in the team's work.

</template>
<template #vi>

Chi phí phát sinh của cả đống phiên dịch, cộng thêm rủi ro hiểu lầm, đơn giản là quá lớn. Một dự án cần một ngôn ngữ chung bền hơn con số chung nhỏ nhất. Với nỗ lực tự giác của đội, domain model có thể cung cấp xương sống cho ngôn ngữ chung ấy, đồng thời nối giao tiếp của đội vào phần cài đặt phần mềm. Ngôn ngữ đó có thể trở nên phổ quát trong công việc của cả đội.

</template>
</Parallel>

<Parallel>
<template #en>

The vocabulary of that UBIQUITOUS LANGUAGE includes the names of classes and prominent operations. The LANGUAGE includes terms to discuss rules that have been made explicit in the model. It is supplemented with terms from high-level organizing principles imposed on the model (such as CONTEXT MAPS and large-scale structures, which will be discussed in Chapters 14 and 16). Finally, this language is enriched with the names of patterns the team commonly applies to the domain model.

</template>
<template #vi>

Từ vựng của ngôn ngữ phổ quát ấy gồm tên các lớp và những thao tác tiêu biểu. Ngôn ngữ này gồm cả các thuật ngữ để bàn những quy tắc đã được biểu hiện hóa trong model. Nó được tiếp thêm bởi các thuật ngữ của những nguyên tắc tổ chức cấp cao áp lên model (như CONTEXT MAP và cấu trúc quy mô lớn, sẽ bàn ở Chương 14 và 16). Sau cùng, ngôn ngữ này được làm giàu bằng tên các pattern mà đội thường áp cho domain model.

</template>
</Parallel>

<Parallel>
<template #en>

The model relationships become the combinatory rules all languages have. The meanings of words and phrases echo the semantics of the model.

</template>
<template #vi>

Các quan hệ của model trở thành quy tắc kết hợp mà mọi ngôn ngữ đều có. Nghĩa của từ và cụm từ vọng theo ngữ nghĩa của model.

</template>
</Parallel>

<Parallel>
<template #en>

The model-based language should be used among developers to describe not only artifacts in the system, but tasks and functionality. This same model should supply the language for the developers and domain experts to communicate with each other, and for the domain experts to communicate among themselves about requirements, development planning, and features. The more pervasively the language is used, the more smoothly understanding will flow.

</template>
<template #vi>

Ngôn ngữ dựa trên model ấy cần được dùng giữa các lập trình viên để mô tả không chỉ các sản phẩm trong hệ thống mà cả công việc và tính năng. Chính model này cần cấp ngôn ngữ cho lập trình viên và chuyên gia domain giao tiếp với nhau, và cho chuyên gia domain trò chuyện với nhau về yêu cầu, kế hoạch phát triển và tính năng. Ngôn ngữ càng thấm rộng bao nhiêu, hiểu biết càng chảy êm bấy nhiêu.

</template>
</Parallel>

<Parallel>
<template #en>

At least, this is where we need to go. But initially the model may simply not be good enough to fill these roles. It may lack the semantic richness of the specialized jargons of the field. But those jargons can't be used unadulterated because they contain ambiguities and contradictions. It may lack the more subtle and active features the developers have created in the code, either because they do not think of those as part of a model, or because the coding style is procedural and only implicitly carries those concepts of the domain.

</template>
<template #vi>

Ít nhất, đó là đích ta cần tới. Nhưng thoạt đầu, model có thể đơn giản chưa đủ tốt để gánh những vai trò này. Nó có thể thiếu độ giàu ngữ nghĩa của các biệt ngữ chuyên ngành của lĩnh vực. Nhưng những biệt ngữ ấy cũng không thể dùng nguyên chất, vì chúng chứa mơ hồ và mâu thuẫn. Model có thể thiếu những tính tinh tế và hoạt động hơn mà lập trình viên đã tạo trong code — hoặc vì họ không nghĩ đó là một phần của model, hoặc vì lối code mang tính thủ tục và chỉ ngầm chở những khái niệm domain ấy.

</template>
</Parallel>

<Parallel>
<template #en>

But although the sequence seems circular, the knowledge crunching process that can produce a more useful kind of model depends on the team's commitment to model-based language. Persistent use of the UBIQUITOUS LANGUAGE will force the model's weaknesses into the open. The team will experiment and find alternatives to awkward terms or combinations. As gaps are found in the language, new words will enter the discussion. These changes to the language will be recognized as changes in the domain model and will lead the team to update class diagrams and rename classes and methods in the code, or even change behavior, when the meaning of a term changes.

</template>
<template #vi>

Dù trình tự nghe có vẻ vòng tròn, tiến trình chắt lọc tri thức có thể sản ra loại model hữu dụng hơn ấy lại phụ thuộc vào cam kết của đội với một ngôn ngữ dựa trên model. Việc kiên trì dùng ngôn ngữ phổ quát sẽ ép các điểm yếu của model lòi ra ngoài ánh sáng. Đội sẽ thí nghiệm và tìm lựa chọn thay thế cho những thuật ngữ hay tổ hợp vụng về. Cứ mỗi lần thấy khe hở trong ngôn ngữ, từ mới lại đi vào thảo luận. Những thay đổi của ngôn ngữ ấy sẽ được nhìn nhận là thay đổi trong domain model, và sẽ dẫn đội cập nhật sơ đồ lớp, đổi tên lớp và phương thức trong code, hoặc thậm chí đổi hành vi, mỗi khi nghĩa của một thuật ngữ đổi.

</template>
</Parallel>

<Parallel>
<template #en>

Committed to using this language in the context of implementation, the developers will point out imprecision or contradictions, engaging the domain experts in discovering workable alternatives.

</template>
<template #vi>

Với cam kết dùng ngôn ngữ này trong bối cảnh cài đặt, lập trình viên sẽ chỉ ra chỗ thiếu chính xác hay mâu thuẫn, kéo chuyên gia domain vào việc tìm những lựa chọn khả thi.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, domain experts will speak outside the scope of the UBIQUITOUS LANGUAGE, to explain and give broader context. But within the scope the model addresses, they should use LANGUAGE and raise concerns when they find it awkward or incomplete-or wrong. By using the model-based language pervasively and not being satisfied until it flows, we approach a model that is complete and comprehensible, made up of simple elements that combine to express complex ideas.

</template>
<template #vi>

Tất nhiên, chuyên gia domain vẫn sẽ nói ra ngoài phạm vi của ngôn ngữ phổ quát, để giải thích và trao bối cảnh rộng hơn. Nhưng trong phạm vi model chiếu tới, họ nên dùng ngôn ngữ này và lên tiếng mỗi khi thấy nó vụng về, thiếu sót — hoặc sai. Bằng cách dùng ngôn ngữ dựa trên model một cách trải rộng và không thỏa mãn cho tới khi nó trôi chảy, ta tiến gần tới một model hoàn chỉnh và dễ hiểu, được dựng từ những phần tử giản dị kết hợp nhau để diễn đạt ý tưởng phức tạp.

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

Use the model as the backbone of a language. Commit the team to exercising that language relentlessly in all communication within the team and in the code. Use the same language in diagrams, writing, and especially speech.

</template>
<template #vi>

Hãy dùng model làm xương sống của một ngôn ngữ. Cam kết cả đội rèn ngôn ngữ ấy không ngừng nghỉ trong mọi giao tiếp nội bộ và trong code. Dùng cùng một ngôn ngữ trong sơ đồ, trong văn bản, và đặc biệt trong lời nói.

</template>
</Parallel>

<Parallel>
<template #en>

Iron out difficulties by experimenting with alternative expressions, which reflect alternative models. Then refactor the code, renaming classes, methods, and modules to conform to the new model. Resolve confusion over terms in conversation, in just the way we come to agree on the meaning of ordinary words.

</template>
<template #vi>

Làm phẳng mọi khó khăn bằng cách thí nghiệm các cách diễn đạt thay thế — thứ phản chiếu các model thay thế. Rồi tái cấu trúc code, đổi tên lớp, phương thức và module để khớp model mới. Giải tỏa rối nằm ở thuật ngữ ngay trong trò chuyện, đúng theo cách ta từng thống nhất nghĩa của những từ đời thường.

</template>
</Parallel>

<Parallel>
<template #en>

Recognize that a change in the UBIQUITOUS LANGUAGE is a change to the model.

</template>
<template #vi>

Hãy nhìn nhận rằng một thay đổi trong ngôn ngữ phổ quát là một thay đổi của model.

</template>
</Parallel>

<Parallel>
<template #en>

Domain experts should object to terms or structures that are awkward or inadequate to convey domain understanding; developers should watch for ambiguity or inconsistency that will trip up design.

</template>
<template #vi>

Chuyên gia domain nên phản đối những thuật ngữ hay kết cấu vụng về hoặc không đủ sức chuyển hiểu biết về domain; lập trình viên nên canh chừng sự mơ hồ hoặc thiếu nhất quán sẽ làm vấp thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

With a UBIQUITOUS LANGUAGE, the model is not just a design artifact. It becomes integral to everything the developers and domain experts do together. The LANGUAGE carries knowledge in a dynamic form. Discussion in the LANGUAGE brings to life the meaning behind the diagrams and code.

</template>
<template #vi>

Với một ngôn ngữ phổ quát, model không còn chỉ là một sản phẩm thiết kế. Nó trở thành phần nguyên vẹn trong mọi việc lập trình viên và chuyên gia domain cùng làm. Ngôn ngữ này chở tri thức dưới một hình thái động. Thảo luận bằng ngôn ngữ này làm sống dậy cái nghĩa nằm sau sơ đồ và code.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

This discussion of UBIQUITOUS LANGUAGE assumes that there is just one model in play. Chapter 14, "Maintaining Model Integrity," deals with the coexistence of different models (and LANGUAGES) and how to keep a model from splintering.

</template>
<template #vi>

Phần bàn về ngôn ngữ phổ quát này giả định chỉ có một model đang hiện diện. Chương 14, "Giữ gìn tính nguyên vẹn của mô hình", xử lý việc cộng tồn của nhiều model (và nhiều ngôn ngữ) khác nhau cùng cách giữ một model khỏi nứt mảnh.

</template>
</Parallel>

<Parallel>
<template #en>

The UBIQUITOUS LANGUAGE is the primary carrier of the aspects of design that don't appear in code-large-scale structures that organize the whole system (see Chapter 16), BOUNDED CONTEXTS that define the relationships of different systems and models (see Chapter 14), and other patterns applied to the model and design.

</template>
<template #vi>

Ngôn ngữ phổ quát là vật chở chủ yếu của những phương diện thiết kế không xuất hiện trong code — các cấu trúc quy mô lớn tổ chức toàn hệ thống (xem Chương 16), các bối cảnh giới hạn (bounded context) định nghĩa quan hệ giữa những hệ thống và model khác nhau (xem Chương 14), cùng các pattern khác áp cho model và thiết kế.

</template>
</Parallel>

<BiHeading anchor="ubiquitous-language-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="ubiquitous-language-s2" en="Working Out a Cargo Router" vi="Giải bài toán định tuyến container" />

<Parallel>
<template #en>

The following two dialogs have subtle, but important, differences. In each scenario, watch for how much the speakers talk about what the software means to the business versus how it works technically. Are the user and developer speaking the same language? Is that language rich enough to carry the discussion of what the application must do?

</template>
<template #vi>

Hai đoạn đối thoại sau có khác biệt tinh tế nhưng quan trọng. Trong từng kịch bản, hãy để ý xem người nói dành bao nhiêu phần cho ý nghĩa của phần mềm đối với nghiệp vụ, đối lập với việc nó chạy kỹ thuật thế nào. Người dùng và lập trình viên có đang nói cùng một ngôn ngữ? Ngôn ngữ ấy có đủ giàu để gánh cuộc bàn về application phải làm gì không?

</template>
</Parallel>

<BiHeading anchor="ubiquitous-language-s3" en="Scenario 1: Minimal Abstraction of the Domain" vi="Kịch bản 1: Trừu tượng hóa domain ở mức tối thiểu" />

<figure id="fig-2-1" data-figs="2.1">
  <img src="/figs/ch02/fig-2-1.png" alt="Fig. 2.1" />
  <figcaption><strong>Fig. 2.1</strong> <br><strong>Hình 2.1</strong></figcaption>
</figure>

<Parallel>
<template #en>

- User: So when we change the customs clearance point, we need to redo the whole routing plan.
- Developer: Right. We'll delete all the rows in the shipment table with that cargo id, then we'll pass the origin, destination, and the new customs clearance point into the Routing Service, and it will repopulate the table. We'll have to have a Boolean in the Cargo so we'll know there is data in the shipment table.
- User: Delete the rows? OK, whatever. Anyway, if we didn't have a customs clearance point at all before, we'll have to do the same thing.
- Developer: Sure, anytime you change the origin, destination, or customs clearance point (or enter one for the first time), we'll check to see if we have shipment data and then we'll delete it and then let the Routing Service regenerate it.
- User: Of course, if the old customs clearance just happened to be the right one, we wouldn't want to do that.
- Developer: Oh, no problem. It's easier to just make the Routing Service redo the loads and unloads every time.
- User: Yes, but it's extra work for us to make all the supporting plans for a new itinerary, so we don't want to reroute unless the change necessitates it.

</template>
<template #vi>

- Người dùng: Thế là mỗi lần đổi điểm thông quan, chúng ta phải làm lại toàn bộ kế hoạch định tuyến.
- Developer: Đúng. Ta sẽ xóa hết các dòng trong bảng shipment mang cargo id ấy, rồi chuyền điểm đi, điểm đến và điểm thông quan mới vào Routing Service, nó sẽ nạp lại bảng. Ta cũng phải thêm một Boolean vào Cargo để biết là còn dữ liệu trong bảng shipment.
- Người dùng: Xóa dòng á? Ờ, miễn là chạy. Dù sao, nếu trước đây chẳng có điểm thông quan nào cả, ta cũng phải làm y hệt.
- Developer: Chắc chắn, bất kể lúc nào đổi điểm đi, điểm đến hay điểm thông quan (hoặc nhập lần đầu), ta sẽ kiểm tra xem có dữ liệu shipment chưa, rồi xóa nó và để Routing Service sinh lại.
- Người dùng: Dĩ nhiên, nếu điểm thông quan cũ tình cờ đã đúng rồi, ta sẽ không muốn làm thế.
- Developer: Ồ, không vấn đề. Cứ để Routing Service làm lại toàn bộ các lệnh nạp và dỡ mỗi lần cho dễ.
- Người dùng: Ừ, nhưng với phía chúng tôi thì mỗi lần lập lại đủ mọi kế hoạch hỗ trợ cho một itinerary mới là thêm công, nên ta không muốn định tuyến lại trừ khi thay đổi bắt buộc.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: Ugh. Well, then, if you are entering a customs clearance point for the first time, we'll have to query the table to find the old derived customs clearance point, and then compare it to the new one. Then we'll know if we need to redo it.

</template>
<template #vi>

Developer: ối. Thôi được, vậy thì khi anh nhập điểm thông quan lần đầu, chúng tôi phải truy vấn bảng để lấy điểm thông quan suy dẫn cũ, rồi so nó với điểm mới. Khi ấy ta mới biết có cần làm lại hay không.

</template>
</Parallel>

<Parallel>
<template #en>

User: You won't have to worry about this on origin or destination, since the itinerary would always change then.

</template>
<template #vi>

Người dùng: Còn điểm đi hay điểm đến thì anh khỏi lo chuyện đó, vì lúc ấy itinerary chắc chắn đổi.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: Good. We won't.

</template>
<template #vi>

Developer: Tốt. Chúng tôi sẽ không phải làm vậy.

</template>
</Parallel>

<BiHeading anchor="ubiquitous-language-s4" en="Scenario 2: Domain Model Enriched to Support Discussion" vi="Kịch bản 2: Domain model được làm giàu để đỡ cuộc bàn" />

<img class="fig-inline" src="/figs/ch02/misc-004.png" alt="illustration" />

<Parallel>
<template #en>

User: So when we change the customs clearance point, we need to redo the whole routing plan.

</template>
<template #vi>

Người dùng: Thế là mỗi lần đổi điểm thông quan, chúng ta phải làm lại toàn bộ kế hoạch định tuyến.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: Right. When you change any of the attributes in the Route Specification, we'll delete the old Itinerary and ask the Routing Service to generate a new one based on the new Route Specification.

</template>
<template #vi>

Developer: Đúng. Khi anh đổi bất kỳ thuộc tính nào trong Route Specification, ta sẽ xóa Itinerary cũ và nhờ Routing Service sinh một Itinerary mới căn cứ theo Route Specification mới.

</template>
</Parallel>

<Parallel>
<template #en>

User: If we hadn't specified a customs clearance point at all before, we'll have to do that at the same time.

</template>
<template #vi>

Người dùng: Nếu trước đây ta chưa hề đặc tả điểm thông quan nào, ta cũng phải làm chuyện đó luôn thể.

</template>
</Parallel>

<Parallel>
<template #en>

Developer: Sure, anytime you change anything in the Route Spec, we'll regenerate the Itinerary. That includes entering something for the first time.

</template>
<template #vi>

Developer: Dĩ nhiên, bất kỳ lúc nào anh đổi bất kỳ thứ gì trong Route Spec, ta sẽ sinh lại Itinerary. Bao gồm cả việc nhập một thứ lần đầu.

</template>
</Parallel>

<Parallel>
<template #en>

- User: Of course, if the old customs clearance just happened to be the right one, we wouldn't want to do that.
- Developer: Oh, no problem. It's easier to just make the Routing Service redo the Itinerary every time.
- User: Yes, but it's extra work for us to make all the supporting plans for a new Itinerary, so we don't want to reroute unless the change necessitates it.
- Developer: Oh. Then we'll have to add some functionality to the Route Specification. Then, whenever you change anything in the Spec, we'll see if the Itinerary still satisfies the Specification. If it doesn't, we'll have the Routing Service regenerate the Itinerary.
- User: You won't have to worry about this on origin or destination, since the Itinerary would always change then.
- Developer: Fine, but it will be simpler for us to just do the comparison every time. The Itinerary will only be generated when the Route Specification is no longer satisfied.

</template>
<template #vi>

- Người dùng: Dĩ nhiên, nếu điểm thông quan cũ tình cờ đã đúng rồi, ta sẽ không muốn làm thế.
- Developer: Ồ, không vấn đề. Cứ để Routing Service làm lại Itinerary mỗi lần cho dễ.
- Người dùng: Ừ, nhưng với phía chúng tôi thì mỗi lần lập lại đủ mọi kế hoạch hỗ trợ cho một Itinerary mới là thêm công, nên ta không muốn định tuyến lại trừ khi thay đổi bắt buộc.
- Developer: Ồ. Vậy thì ta sẽ phải thêm chút chức năng vào Route Specification. Rồi bất kỳ lúc nào anh đổi thứ gì trong Spec, ta sẽ xem Itinerary còn thỏa mãn Specification không. Nếu không, ta sẽ để Routing Service sinh lại Itinerary.
- Người dùng: Còn điểm đi hay điểm đến thì anh khỏi lo chuyện đó, vì lúc ấy Itinerary chắc chắn đổi.
- Developer: Được thôi, nhưng cứ so sánh mỗi lần sẽ đơn giản hơn với chúng tôi. Itinerary chỉ được sinh khi Route Specification không còn được thỏa mãn.

</template>
</Parallel>

<Parallel>
<template #en>

The second dialog conveys more of the intent of the domain expert. The user employed the word "itinerary" in both dialogs, but in the second it was an object the two could discuss precisely, concretely. They discussed the "route specification" explicitly, instead of describing it each time in terms of attributes and procedures.

</template>
<template #vi>

Đoạn đối thoại thứ hai chuyển được nhiều hơn ý đồ của chuyên gia domain. Người dùng đều dùng từ "itinerary" trong cả hai đoạn, nhưng ở đoạn thứ hai nó là một đối tượng mà hai bên bàn được một cách chính xác, cụ thể. Họ bàn "route specification" một cách tường minh, thay vì mỗi lần lại mô tả nó bằng thuộc tính và thủ tục.

</template>
</Parallel>

<Parallel>
<template #en>

These two dialogs were deliberately constructed to closely parallel each other. Realistically, the first would have been more verbose, bloated with explanations of application features and miscommunications. The domain-model-based terminology of the second design makes the second dialog more concise.

</template>
<template #vi>

Hai đoạn đối thoại này được cố tình dựng để gần như song song nhau. Thực tế thì đoạn đầu sẽ còn dài dòng hơn, phình ra bởi những lời giải thích tính năng application và những hiểu nhầm. Bộ thuật ngữ dựa trên domain model của thiết kế thứ hai khiến đoạn đối thoại thứ hai gọn hơn.

</template>
</Parallel>
