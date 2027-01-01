---
title: "Modeling Paradigms"
description: "Paradigm mô hình hóa"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Module — đóng gói</span><span class=\"nav-en\">MODULES (A.K.A. PACKAGES)</span></span>"
  link: "/ch05/modules-a-k-a-packages"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 6: Vòng đời của một đối tượng miền</span><span class=\"nav-en\">Chapter 6: The Life Cycle of a Domain Object</span></span>"
  link: "/ch06/chapter-intro"
---

<BiHeading anchor="modeling-paradigms" en="Modeling Paradigms" vi="Paradigm mô hình hóa" />

<Parallel>
<template #en>

MODEL-DRIVEN DESIGN calls for an implementation technology in tune with the particular modeling paradigm being applied. Many such paradigms have been experimented with, but only a few have been widely used in practice. At present, the dominant paradigm is objectoriented design, and most complex projects these days set out to use objects. This predominance has come about for a variety of reasons: some factors are intrinsic to objects, some are circumstantial, and others derive from the advantages that come from wide usage itself.

</template>
<template #vi>

Thiết kế hướng mô hình đòi hỏi một công nghệ cài đặt phù hợp với paradigm mô hình hóa cụ thể đang được áp dụng. Nhiều paradigm như vậy đã được thử nghiệm, nhưng chỉ một số ít được sử dụng rộng rãi trong thực tế. Hiện nay, paradigm thống trị là thiết kế hướng đối tượng, và hầu hết các dự án phức tạp ngày nay đều đặt ra để sử dụng đối tượng. Sự thống trị này đến vì nhiều lý do: một số yếu tố là cố hữu với đối tượng, một số là do hoàn cảnh, và số khác bắt nguồn từ những lợi thế đến từ chính việc sử dụng rộng rãi.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-s1" en="Why the Object Paradigm Predominates" vi="Tại sao paradigm hướng đối tượng thống trị" />

<Parallel>
<template #en>

Many of the reasons teams choose the object paradigm are not technical, or even intrinsic to objects. But right out of the gate, object modeling does strike a nice balance of simplicity and sophistication.

</template>
<template #vi>

Nhiều lý do khiến các nhóm chọn paradigm đối tượng không phải là kỹ thuật, hay thậm chí không phải là cố hữu với đối tượng. Nhưng ngay từ đầu, mô hình hóa đối tượng đã tạo ra sự cân bằng tốt giữa sự đơn giản và sự tinh tế.

</template>
</Parallel>

<Parallel>
<template #en>

If a modeling paradigm is too esoteric, not enough developers will master it, and they will use it badly. If the nontechnical members of the team can't grasp at least the rudiments of the paradigm, they will not understand the model, and the UBIQUITOUS LANGUAGE will be lost. The fundamentals of object-oriented design seem to come naturally to most people. Although some developers miss the subtleties of modeling, even nontechnologists can follow a diagram of an object model.

</template>
<template #vi>

Nếu một paradigm mô hình hóa quá khó hiểu, không đủ lập trình viên sẽ nắm vững nó, và họ sẽ sử dụng nó kém. Nếu các thành viên phi kỹ thuật của nhóm không thể nắm bắt ít nhất những điều cơ bản của paradigm, họ sẽ không hiểu model, và ngôn ngữ phổ quát sẽ bị mất. Những nguyên tắc cơ bản của thiết kế hướng đối tượng có vẻ đến tự nhiên với hầu hết mọi người. Mặc dù một số lập trình viên bỏ lỡ những sắc thái tinh tế của mô hình hóa, ngay cả những người không phải kỹ thuật cũng có thể theo dõi sơ đồ của object model.

</template>
</Parallel>

<Parallel>
<template #en>

Yet, simple as the concept of object modeling is, it has proven rich enough to capture important domain knowledge. And it has been supported from the outset by development tools that allowed a model to be expressed in software.

</template>
<template #vi>

Tuy nhiên, đơn giản như khái niệm mô hình hóa đối tượng là, nó đã chứng minh đủ phong phú để nắm bắt tri thức domain quan trọng. Và nó đã được hỗ trợ từ đầu bởi các công cụ phát triển cho phép model được biểu đạt trong phần mềm.

</template>
</Parallel>

<Parallel>
<template #en>

Today, the object paradigm also has some significant circumstantial advantages deriving from maturity and widespread adoption. Without mature infrastructure and tool support, a project can get sidetracked into technological R&amp;D, delaying and diverting resources away from application development and introducing technical risks. Some technologies don't play well with others, and it may not be possible to integrate them with industry-standard solutions, forcing the team to reinvent common utilities. But over the years, many of these problems have been solved for objects, or made irrelevant by widespread adoption. (Now it falls on other approaches to integrate with mainstream object technology.) Most new technologies provide the means to integrate with the popular object-oriented platforms. This makes integration easier and even leaves open the option of mixing in subsystems based on other modeling paradigms (which we will discuss later in this chapter).

</template>
<template #vi>

Ngày nay, paradigm đối tượng cũng có một số lợi thế hoàn cảnh đáng kể xuất phát từ sự trưởng thành và việc áp dụng rộng rãi. Không có hạ tầng trưởng thành và hỗ trợ công cụ, một dự án có thể bị lạc hướng vào R&D công nghệ, trì hoãn và chuyển hướng tài nguyên khỏi phát triển ứng dụng và giới thiệu các rủi ro kỹ thuật. Một số công nghệ không tương thích tốt với các công nghệ khác, và có thể không thể tích hợp chúng với các giải pháp tiêu chuẩn ngành, buộc nhóm phải phát minh lại các tiện ích thông thường. Nhưng qua nhiều năm, nhiều vấn đề này đã được giải quyết cho đối tượng, hoặc trở nên không còn liên quan do việc áp dụng rộng rãi. (Bây giờ các cách tiếp cận khác phải tích hợp với công nghệ đối tượng chính thống.) Hầu hết các công nghệ mới cung cấp phương tiện để tích hợp với các nền tảng hướng đối tượng phổ biến. Điều này làm cho việc tích hợp dễ dàng hơn và thậm chí để ngỏ tùy chọn pha trộn các hệ thống con dựa trên các paradigm mô hình hóa khác (chúng ta sẽ thảo luận sau trong chương này).

</template>
</Parallel>

<Parallel>
<template #en>

Equally important is the maturity of the developer community and the design culture itself. A project that adopts a novel paradigm may be unable to find developers with expertise in the technology, or with the experience to create effective models in the chosen paradigm. It may not be feasible to educate developers in a reasonable amount of time because the patterns for making the most of the paradigm and technology haven't gelled yet. Perhaps the pioneers of the field are effective but haven't yet published their insights in an accessible form.

</template>
<template #vi>

Quan trọng không kém là sự trưởng thành của cộng đồng lập trình viên và chính văn hóa thiết kế. Một dự án áp dụng paradigm mới lạ có thể không tìm được các lập trình viên có chuyên môn về công nghệ, hoặc có kinh nghiệm để tạo ra các model hiệu quả trong paradigm đã chọn. Có thể không khả thi để đào tạo lập trình viên trong một lượng thời gian hợp lý vì các pattern để tận dụng tối đa paradigm và công nghệ chưa được hình thành. Có lẽ những người tiên phong trong lĩnh vực này hiệu quả nhưng chưa xuất bản những hiểu biết của họ theo dạng dễ tiếp cận.

</template>
</Parallel>

<Parallel>
<template #en>

Objects are already understood by a community of thousands of developers, project managers, and all the other specialists involved in project work.

</template>
<template #vi>

Đối tượng đã được hiểu bởi một cộng đồng hàng nghìn lập trình viên, quản lý dự án, và tất cả các chuyên gia khác tham gia vào công việc dự án.

</template>
</Parallel>

<Parallel>
<template #en>

A story from an object-oriented project of only a decade ago illustrates the risks of working in an immature paradigm. In the early 1990s, this project committed itself to several cutting-edge technologies, including use of an object-oriented database on a large scale. It was exciting. People on the team would proudly tell visitors that we were deploying the biggest database this technology had ever supported. When I joined the project, different teams were spinning out object-oriented designs and storing their objects in the database effortlessly. But gradually the realization crept upon us that we were beginning to absorb a significant fraction of the database's capacitywith test data! The actual database would be dozens of times larger. The actual transaction volume would be dozens of times higher. Was it impossible to use this technology for this application? Had we used it improperly? We were out of our depth.

</template>
<template #vi>

Một câu chuyện từ dự án hướng đối tượng chỉ một thập kỷ trước minh họa những rủi ro khi làm việc trong một paradigm chưa trưởng thành. Vào đầu những năm 1990, dự án này cam kết với một số công nghệ tiên tiến, bao gồm sử dụng cơ sở dữ liệu hướng đối tượng ở quy mô lớn. Thật thú vị. Mọi người trong nhóm sẽ tự hào nói với khách thăm rằng chúng tôi đang triển khai cơ sở dữ liệu lớn nhất mà công nghệ này từng hỗ trợ. Khi tôi tham gia dự án, các nhóm khác nhau đang tạo ra các thiết kế hướng đối tượng và lưu trữ các đối tượng của họ vào cơ sở dữ liệu một cách dễ dàng. Nhưng dần dần sự nhận ra len lỏi đến với chúng tôi rằng chúng tôi bắt đầu chiếm một phần đáng kể dung lượng của cơ sở dữ liệu — chỉ với dữ liệu kiểm thử! Cơ sở dữ liệu thực tế sẽ lớn hơn hàng chục lần. Khối lượng giao dịch thực tế sẽ cao hơn hàng chục lần. Liệu có thể sử dụng công nghệ này cho ứng dụng này không? Chúng tôi đã sử dụng nó không đúng cách? Chúng tôi đã vượt quá tầm.

</template>
</Parallel>

<Parallel>
<template #en>

Fortunately, we were able to bring onto the team one of a handful of people in the world with the skills to extricate us from the problem. He named his price and we paid it. There were three sources of the problem. First, the off-the-shelf infrastructure provided with the database simply didn't scale up to our needs. Second, storage of fine-grained objects turned out to be much more costly than we had realized. Third, parts of the object model had such a tangle of interdependencies that contention became a problem with a relatively small number of concurrent transactions.

</template>
<template #vi>

May mắn thay, chúng tôi có thể đưa vào nhóm một trong số ít người trên thế giới có kỹ năng để giải cứu chúng tôi khỏi vấn đề. Ông ta đưa ra giá của mình và chúng tôi đã trả. Có ba nguồn gốc của vấn đề. Thứ nhất, hạ tầng có sẵn được cung cấp với cơ sở dữ liệu đơn giản là không mở rộng được để đáp ứng nhu cầu của chúng tôi. Thứ hai, lưu trữ các đối tượng chi tiết hóa ra tốn kém hơn nhiều so với chúng tôi đã nhận ra. Thứ ba, các phần của object model có sự phụ thuộc lẫn nhau rối rắm đến mức tranh chấp trở thành vấn đề với số lượng tương đối nhỏ các giao dịch đồng thời.

</template>
</Parallel>

<Parallel>
<template #en>

With the help of this hired expert, we enhanced the infrastructure. The team, now aware of the impact of fine-grained objects, began to find models that worked better with this technology. All of us deepened our thinking about the importance of limiting the web of relationships in a model, and we began applying this new understanding to making better models with more decoupling between closely interrelated aggregates.

</template>
<template #vi>

Với sự giúp đỡ của chuyên gia được thuê này, chúng tôi đã cải thiện hạ tầng. Nhóm, giờ đây nhận thức được tác động của các đối tượng chi tiết, bắt đầu tìm các model hoạt động tốt hơn với công nghệ này. Tất cả chúng tôi đào sâu suy nghĩ về tầm quan trọng của việc giới hạn mạng lưới quan hệ trong model, và chúng tôi bắt đầu áp dụng sự hiểu biết mới này để tạo ra các model tốt hơn với sự tách rời nhiều hơn giữa các aggregate có quan hệ chặt chẽ.

</template>
</Parallel>

<Parallel>
<template #en>

Several months were lost in this recovery, in addition to the earlier months spent going down a failed path. And this had not been the team's first setback resulting from the immaturity of the chosen technologies and our own lack of experience with the associated learning curve. Sadly, this project eventually retrenched and became quite conservative. To this day they use the exotic technologies, but for cautiously scoped applications that probably don't really benefit from them.

</template>
<template #vi>

Vài tháng bị mất trong quá trình phục hồi này, ngoài những tháng trước đó dành cho việc đi theo con đường thất bại. Và đây không phải là thất bại đầu tiên của nhóm do sự non trẻ của các công nghệ được chọn và sự thiếu kinh nghiệm của chúng tôi với đường cong học tập liên quan. Đáng buồn thay, dự án này cuối cùng đã thu hẹp lại và trở nên khá bảo thủ. Cho đến ngày nay họ sử dụng các công nghệ kỳ lạ, nhưng cho các ứng dụng có phạm vi thận trọng mà có lẽ không thực sự được hưởng lợi từ chúng.

</template>
</Parallel>

<Parallel>
<template #en>

A decade later, object-oriented technology is relatively mature. Most common infrastructure needs can be met with off-the-shelf solutions that have been used in the field. Mission-critical tools come from major vendors, often multiple vendors, or from stable open-source projects. Many of these infrastructure pieces themselves are used widely enough that there is a base of people who already understand them, as well as books explaining them, and so forth. The limitations of these established technologies are fairly well understood, so that knowledgeable teams are less likely to overreach.

</template>
<template #vi>

Một thập kỷ sau, công nghệ hướng đối tượng tương đối trưởng thành. Hầu hết các nhu cầu hạ tầng phổ biến có thể được đáp ứng bằng các giải pháp có sẵn đã được sử dụng trong thực tế. Các công cụ thiết yếu đến từ các nhà cung cấp lớn, thường là nhiều nhà cung cấp, hoặc từ các dự án mã nguồn mở ổn định. Nhiều phần hạ tầng này bản thân chúng được sử dụng đủ rộng rãi để có một cơ sở người đã hiểu chúng, cũng như các sách giải thích chúng, v.v. Những hạn chế của các công nghệ được thiết lập này được hiểu khá rõ, để các nhóm có kiến thức ít có khả năng vượt tầm hơn.

</template>
</Parallel>

<Parallel>
<template #en>

Other interesting modeling paradigms just don't have this maturity. Some are too hard to master and will never be used outside small specialties. Others have potential, but the technical infrastructure is still patchy or shaky, and few people understand the subtleties of creating good models for them. These may come of age, but they are not ready for most projects.

</template>
<template #vi>

Các paradigm mô hình hóa thú vị khác chỉ đơn giản là không có sự trưởng thành này. Một số quá khó để nắm vững và sẽ không bao giờ được sử dụng ngoài các chuyên ngành nhỏ. Các paradigm khác có tiềm năng, nhưng hạ tầng kỹ thuật vẫn còn vá víu hoặc lung lay, và ít người hiểu những sắc thái tinh tế của việc tạo ra các model tốt cho chúng. Chúng có thể trưởng thành theo thời gian, nhưng chưa sẵn sàng cho hầu hết các dự án.

</template>
</Parallel>

<Parallel>
<template #en>

This is why, for the present, most projects attempting MODELDRIVEN DESIGN are wise to use object-oriented technology as the core of their system. They will not be locked into an object-only system-because objects have become the mainstream of the industry, integration tools are available to connect with almost any other technology in current use.

</template>
<template #vi>

Đây là lý do tại sao, trong thời điểm hiện tại, hầu hết các dự án đang cố gắng thiết kế hướng mô hình đều khôn ngoan khi sử dụng công nghệ hướng đối tượng làm cốt lõi của hệ thống của họ. Họ sẽ không bị khóa vào một hệ thống chỉ dùng đối tượng — vì đối tượng đã trở thành dòng chính của ngành, các công cụ tích hợp có sẵn để kết nối với hầu hết bất kỳ công nghệ nào khác đang được sử dụng hiện tại.

</template>
</Parallel>

<Parallel>
<template #en>

Yet this doesn't mean that people should restrict themselves to objects forever. Traveling with the crowd provides some safety, but it isn't always the way to go. Object models address a large number of practical software problems, but there are domains that are not natural to model as discrete packets of encapsulated behavior. For example, domains that are intensely mathematical or that are dominated by global logical reasoning do not fit well into the object-oriented paradigm.

</template>
<template #vi>

Tuy nhiên, điều này không có nghĩa là mọi người nên tự hạn chế bản thân với đối tượng mãi mãi. Đi theo đám đông mang lại một sự an toàn nào đó, nhưng không phải lúc nào cũng là cách tốt nhất. Object model giải quyết một số lượng lớn các vấn đề phần mềm thực tế, nhưng có những domain không tự nhiên để mô hình hóa như các gói rời rạc của hành vi đóng gói. Ví dụ, các domain có tính toán học cao hoặc bị chi phối bởi lý luận logic toàn cục không phù hợp tốt với paradigm hướng đối tượng.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-s2" en="Nonobjects in an Object World" vi="Phi đối tượng trong thế giới đối tượng" />

<Parallel>
<template #en>

A domain model does not have to be an object model. There are MODEL-DRIVEN DESIGNS implemented in Prolog, for example, with a model made up of logical rules and facts. Model paradigms have been conceived to address certain ways people like to think about domains. Then the models of those domains are shaped by the paradigm. The result is a model that conforms to the paradigm so that it can be effectively implemented in the tools that support that modeling style.

</template>
<template #vi>

Domain model không nhất thiết phải là object model. Có các thiết kế hướng mô hình được cài đặt trong Prolog, ví dụ, với model bao gồm các quy tắc logic và sự kiện. Các paradigm model đã được hình thành để giải quyết các cách nhất định mà mọi người thích nghĩ về domain. Sau đó các model của các domain đó được định hình bởi paradigm. Kết quả là model phù hợp với paradigm để nó có thể được cài đặt hiệu quả trong các công cụ hỗ trợ phong cách mô hình hóa đó.

</template>
</Parallel>

<Parallel>
<template #en>

Whatever the dominant model paradigm may be on a project, there are bound to be parts of the domain that would be much easier to express in some other paradigm. When there are just a few anomalous elements of a domain that otherwise works well in a paradigm, developers can live with a few awkward objects in an otherwise consistent model. (Or, on the other extreme, if the greater part of the problem domain is more naturally expressed in a particular other paradigm, it may make sense to switch paradigms altogether and choose a different implementation platform.) But when major parts of the domain seem to belong to different paradigms, it is intellectually appealing to model each part in a paradigm that fits, using a mixture of tool sets to support implementation. When the interdependence is small, a subsystem in the other paradigm can be encapsulated, such as a complex math calculation that simply needs to be called by an object. Other times the different aspects are more intertwined, such as when the interaction of the objects depends on some mathematical relationships.

</template>
<template #vi>

Dù paradigm model thống trị trên một dự án là gì, nhất định có những phần của domain sẽ dễ biểu đạt hơn nhiều trong một paradigm khác. Khi chỉ có một vài phần tử bất thường của domain mà nếu không thì hoạt động tốt trong một paradigm, lập trình viên có thể sống với một vài đối tượng khó xử trong một model nhất quán nếu không. (Hay, ở thái cực kia, nếu phần lớn hơn của domain bài toán được biểu đạt tự nhiên hơn trong một paradigm cụ thể khác, có thể hợp lý khi chuyển đổi hoàn toàn paradigm và chọn nền tảng cài đặt khác.) Nhưng khi các phần lớn của domain có vẻ thuộc các paradigm khác nhau, việc mô hình hóa từng phần trong paradigm phù hợp có sức hút về mặt trí tuệ, sử dụng hỗn hợp các bộ công cụ để hỗ trợ cài đặt. Khi sự phụ thuộc lẫn nhau nhỏ, một hệ thống con trong paradigm kia có thể được đóng gói, chẳng hạn như một phép tính toán học phức tạp chỉ cần được gọi bởi một đối tượng. Các lần khác các khía cạnh khác nhau lại đan xen nhau hơn, chẳng hạn khi tương tác của các đối tượng phụ thuộc vào một số quan hệ toán học.

</template>
</Parallel>

<Parallel>
<template #en>

This is what motivates the integration into object systems of such nonobject components as business rules engines and workflow engines. Mixing paradigms allows developers to model particular concepts in the style that fits best. Furthermore, most systems must use some nonobject technical infrastructure, most commonly relational databases. But making a coherent model that spans paradigms is hard, and making the supporting tools coexist is complicated. When developers can't clearly see a coherent model embodied in the software, MODEL-DRIVEN DESIGN can go out the window, even as this mixture increases the need for it.

</template>
<template #vi>

Đây là điều thúc đẩy việc tích hợp vào các hệ thống đối tượng các thành phần phi đối tượng như business rules engine và workflow engine. Pha trộn paradigm cho phép lập trình viên mô hình hóa các khái niệm cụ thể theo phong cách phù hợp nhất. Hơn nữa, hầu hết các hệ thống phải sử dụng một số hạ tầng kỹ thuật phi đối tượng, phổ biến nhất là cơ sở dữ liệu quan hệ. Nhưng việc tạo ra một model mạch lạc trải rộng qua các paradigm là khó, và làm cho các công cụ hỗ trợ cùng tồn tại là phức tạp. Khi lập trình viên không thể thấy rõ ràng một model mạch lạc được thể hiện trong phần mềm, thiết kế hướng mô hình có thể bay ra cửa sổ, ngay cả khi hỗn hợp này tăng nhu cầu cho nó.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-s3" en="Sticking with MODEL-DRIVEN DESIGN When Mixing Paradigms" vi="Duy trì thiết kế hướng mô hình khi pha trộn paradigm" />

<Parallel>
<template #en>

Rules engines will serve as an example of a technology sometimes mixed into an object-oriented application development project. A knowledge-rich domain model probably contains explicit rules, yet the object paradigm lacks specific semantics for stating rules and their interactions. Although rules can be modeled as objects, and often are successfully, object encapsulation makes it awkward to apply global rules that cross the whole system. Rules engine technology is appealing because it promises to provide a more natural and declarative way to define rules, effectively allowing the rules paradigm to be mixed into the object paradigm. The logic paradigm is well developed and powerful, and it seems like a good complement to the strengths and weaknesses of objects.

</template>
<template #vi>

Rules engine sẽ đóng vai trò ví dụ về công nghệ đôi khi được pha trộn vào dự án phát triển ứng dụng hướng đối tượng. Một domain model giàu tri thức có lẽ chứa các quy tắc tường minh, nhưng paradigm đối tượng thiếu ngữ nghĩa cụ thể để phát biểu quy tắc và sự tương tác của chúng. Mặc dù các quy tắc có thể được mô hình hóa như đối tượng, và thường thành công, nhưng việc đóng gói đối tượng làm cho việc áp dụng các quy tắc toàn cục băng qua toàn bộ hệ thống trở nên khó xử. Công nghệ rules engine hấp dẫn vì nó hứa cung cấp một cách khai báo và tự nhiên hơn để định nghĩa quy tắc, hiệu quả cho phép paradigm quy tắc được pha trộn vào paradigm đối tượng. Paradigm logic được phát triển tốt và mạnh mẽ, và có vẻ như là một bổ sung tốt cho điểm mạnh và điểm yếu của đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

But people don't always get what they hope for out of rules engines. Some products just don't work very well. Some lack a seamless view that can show the relatedness of model concepts that run between the two implementation environments. One common outcome is an application fractured in two: a static data storage system using objects, and an ad hoc rules processing application that has lost almost all connection with the object model.

</template>
<template #vi>

Nhưng mọi người không phải lúc nào cũng nhận được những gì họ hy vọng từ rules engine. Một số sản phẩm đơn giản là không hoạt động tốt. Một số thiếu góc nhìn liền mạch có thể hiển thị sự liên quan của các khái niệm model chạy giữa hai môi trường cài đặt. Một kết quả phổ biến là ứng dụng bị vỡ đôi: một hệ thống lưu trữ dữ liệu tĩnh sử dụng đối tượng, và một ứng dụng xử lý quy tắc tùy ứng (ad hoc) đã mất gần hết kết nối với object model.

</template>
</Parallel>

<Parallel>
<template #en>

It is important to continue to think in terms of models while working with rules. The team has to find a single model that can work with both implementation paradigms. This is not easy, but it should be possible if the rules engine allows expressive implementation. Otherwise, the data and the rules become unconnected. The rules in the engine end up more like little programs than conceptual rules in the domain model. With tight, clear relationships between the rules and the objects, the meaning of both pieces is retained.

</template>
<template #vi>

Điều quan trọng là tiếp tục suy nghĩ theo model khi làm việc với các quy tắc. Nhóm phải tìm một model duy nhất có thể hoạt động với cả hai paradigm cài đặt. Điều này không dễ, nhưng sẽ khả thi nếu rules engine cho phép cài đặt biểu đạt được. Nếu không, dữ liệu và quy tắc trở nên không kết nối. Các quy tắc trong engine kết thúc giống các chương trình nhỏ hơn là các quy tắc khái niệm trong domain model. Với các mối quan hệ chặt chẽ, rõ ràng giữa các quy tắc và đối tượng, ý nghĩa của cả hai phần đều được giữ lại.

</template>
</Parallel>

<Parallel>
<template #en>

Without a seamless environment, it falls on the developers to distill a model made up of clear, fundamental concepts to hold the whole design together.

</template>
<template #vi>

Không có môi trường liền mạch, trách nhiệm rơi vào các lập trình viên để chắt lọc một model bao gồm các khái niệm rõ ràng, cơ bản để giữ toàn bộ thiết kế lại với nhau.

</template>
</Parallel>

<Parallel>
<template #en>

The most effective tool for holding the parts together is a robust UBIQUITOUS LANGUAGE that underlies the whole heterogeneous model. Consistently applying names in the two environments and exercising those names in the UBIQUITOUS LANGUAGE can help bridge the gap.

</template>
<template #vi>

Công cụ hiệu quả nhất để giữ các phần lại với nhau là ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE) vững chắc làm nền tảng cho toàn bộ model không đồng nhất. Áp dụng nhất quán các tên trong hai môi trường và thực hành các tên đó trong ngôn ngữ phổ quát có thể giúp thu hẹp khoảng cách.

</template>
</Parallel>

<Parallel>
<template #en>

This is a topic that deserves a book of its own. The goal of this section is merely to show that it isn't necessary to give up MODELDRIVEN DESIGN, and that it is worth the effort to keep it.

</template>
<template #vi>

Đây là chủ đề xứng đáng có một cuốn sách riêng. Mục tiêu của phần này chỉ đơn giản là chỉ ra rằng không cần phải từ bỏ thiết kế hướng mô hình, và việc giữ gìn nó là xứng đáng.

</template>
</Parallel>

<Parallel>
<template #en>

Although a MODEL-DRIVEN DESIGN does not have to be object oriented, it does depend on having an expressive implementation of the model constructs, be they objects, rules, or workflows. If the available tool does not facilitate that expressiveness, reconsider the choice of tools. An unexpressive implementation negates the advantage of the extra paradigm.

</template>
<template #vi>

Mặc dù thiết kế hướng mô hình không nhất thiết phải hướng đối tượng, nó phụ thuộc vào việc có một cài đặt biểu đạt được của các cấu trúc model, dù chúng là đối tượng, quy tắc hay workflow. Nếu công cụ hiện có không tạo điều kiện cho sự biểu đạt đó, hãy xem xét lại việc chọn công cụ. Một cài đặt không biểu đạt được phủ nhận lợi thế của paradigm bổ sung.

</template>
</Parallel>

<Parallel>
<template #en>

Here are four rules of thumb for mixing nonobject elements into a predominantly object-oriented system:

</template>
<template #vi>

Dưới đây là bốn nguyên tắc ngón tay cái để pha trộn các phần tử phi đối tượng vào một hệ thống chủ yếu hướng đối tượng:

</template>
</Parallel>

<Parallel>
<template #en>

- Don't fight the implementation paradigm. There's always another way to think about a domain. Find model concepts that fit the paradigm.
- Lean on the ubiquitous language. Even when there is no rigorous connection between tools, very consistent use of language can keep parts of the design from diverging.
- Don't get hung up on UML. Sometimes the fixation on a tool, such as UML diagramming, leads people to distort the model to make it fit what can easily be drawn. For example, UML does have some features for representing constraints, but they are not always sufficient. Some other style of drawing (perhaps conventional for the other paradigm), or simple English descriptions, are better than tortuous adaptation of a drawing style intended for a certain view of objects.
- Be skeptical. Is the tool really pulling its weight? Just because you have some rules, that doesn't necessarily mean you need the overhead of a rules engine. Rules can be expressed as objects, perhaps a little less neatly; multiple paradigms complicate matters enormously.

</template>
<template #vi>

- Đừng chống lại paradigm cài đặt. Luôn có cách khác để nghĩ về một domain. Tìm các khái niệm model phù hợp với paradigm.
- Dựa vào ngôn ngữ phổ quát. Ngay cả khi không có kết nối nghiêm ngặt giữa các công cụ, việc sử dụng ngôn ngữ rất nhất quán có thể giữ cho các phần của thiết kế không phân kỳ.
- Đừng mắc kẹt vào UML. Đôi khi sự cố định vào một công cụ, chẳng hạn như sơ đồ UML, dẫn mọi người đến việc bóp méo model để làm cho nó phù hợp với những gì có thể dễ dàng vẽ. Ví dụ, UML có một số tính năng để biểu diễn ràng buộc, nhưng chúng không phải lúc nào cũng đủ. Một số phong cách vẽ khác (có lẽ theo quy ước cho paradigm kia), hoặc các mô tả tiếng Anh đơn giản, tốt hơn là sự thích nghi khúc khuỷu của phong cách vẽ dành cho một góc nhìn nhất định về đối tượng.
- Hãy hoài nghi. Công cụ có thực sự đáng giá không? Chỉ vì bạn có một số quy tắc, điều đó không nhất thiết có nghĩa là bạn cần chi phí của một rules engine. Các quy tắc có thể được biểu đạt như đối tượng, có lẽ hơi kém gọn gàng hơn; nhiều paradigm làm phức tạp vấn đề rất nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

Before taking on the burden of mixed paradigms, the options within the dominant paradigm should be exhausted. Even though some domain concepts don't present themselves as obvious objects, they often can be modeled within the paradigm. Chapter 9 will discuss the modeling of unconventional types of concepts using object technology.

</template>
<template #vi>

Trước khi gánh nặng của các paradigm hỗn hợp, các tùy chọn trong paradigm thống trị nên được tận dụng hết. Mặc dù một số khái niệm domain không tự biểu hiện như các đối tượng rõ ràng, chúng thường có thể được mô hình hóa trong paradigm. Chương 9 sẽ thảo luận về việc mô hình hóa các loại khái niệm không thông thường bằng công nghệ đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

The relational paradigm is a special case of paradigm mixing. The most common nonobject technology, the relational database is also more intimately related to the object model than other components, because it acts as the persistent store of the data that makes up the objects themselves. Storing object data in relational databases will be discussed in Chapter 6, along with the many other challenges of the object life cycle.

</template>
<template #vi>

Paradigm quan hệ là trường hợp đặc biệt của pha trộn paradigm. Công nghệ phi đối tượng phổ biến nhất, cơ sở dữ liệu quan hệ cũng liên quan mật thiết hơn với object model so với các thành phần khác, vì nó đóng vai trò là kho lưu trữ bền vững của dữ liệu tạo nên chính các đối tượng. Việc lưu trữ dữ liệu đối tượng trong cơ sở dữ liệu quan hệ sẽ được thảo luận trong Chương 6, cùng với nhiều thách thức khác của vòng đời đối tượng.

</template>
</Parallel>
