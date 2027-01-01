---
title: "PUBLISHED LANGUAGE"
description: "Published Language"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Open Host Service</span><span class=\"nav-en\">OPEN HOST SERVICE</span></span>"
  link: "/ch14/open-host-service"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thống nhất &quot;con voi&quot;</span><span class=\"nav-en\">Unifying an Elephant</span></span>"
  link: "/ch14/unifying-an-elephant"
---

<BiHeading anchor="published-language" en="PUBLISHED LANGUAGE" vi="Published Language" />

<Parallel>
<template #en>

The translation between the models of two BOUNDED CONTEXTS requires a common language.

</template>
<template #vi>

Việc dịch thuật giữa các model của hai BOUNDED CONTEXT yêu cầu một ngôn ngữ chung.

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

When two domain models must coexist and information must pass between them, the translation process itself can become complex and hard to document and understand. If we are building a new system, we will typically believe that our new model is the best available, and so we will think in terms of translating directly into it. But sometimes we are enhancing a set of older systems and trying to integrate them. Choosing one messy model over the other may be choosing the lesser of two evils.

</template>
<template #vi>

Khi hai domain model phải cùng tồn tại và thông tin phải đi qua giữa chúng, bản thân quá trình dịch thuật có thể trở nên phức tạp và khó tài liệu hóa cũng như hiểu được. Nếu chúng ta đang xây dựng một hệ thống mới, chúng ta thường sẽ tin rằng model mới của chúng ta là tốt nhất hiện có, và vì vậy chúng ta sẽ nghĩ về việc dịch trực tiếp vào nó. Nhưng đôi khi chúng ta đang nâng cấp một tập hợp các hệ thống cũ hơn và cố gắng tích hợp chúng. Chọn một model lộn xộn này hơn cái kia có thể là chọn cái ít tệ hơn trong hai cái xấu.

</template>
</Parallel>

<Parallel>
<template #en>

Another situation: When businesses want to exchange information with one another, how do they do it? Not only is it unrealistic to expect one to adopt the domain model of the other, it may be undesirable for both parties. A domain model is developed to solve problems for its users; such a model may contain features that needlessly complicate communication with another system. Also, if the model underlying one of the applications is used as the communications medium, it cannot be changed freely to meet new needs, but must be very stable to support the ongoing communication role.

</template>
<template #vi>

Một tình huống khác: Khi các doanh nghiệp muốn trao đổi thông tin với nhau, họ làm thế nào? Không chỉ là không thực tế khi mong đợi một bên áp dụng domain model của bên kia, nó có thể không mong muốn cho cả hai bên. Một domain model được phát triển để giải quyết vấn đề cho người dùng của nó; model như vậy có thể chứa các tính năng phức tạp hóa không cần thiết việc giao tiếp với hệ thống khác. Ngoài ra, nếu model cơ sở của một trong các ứng dụng được sử dụng như phương tiện truyền thông, nó không thể được thay đổi tự do để đáp ứng nhu cầu mới, mà phải rất ổn định để hỗ trợ vai trò giao tiếp liên tục.

</template>
</Parallel>

<Parallel>
<template #en>

Direct translation to and from the existing domain models may not be a good solution. Those models may be overly complex or poorly factored. They are probably undocumented. If one is used as a data interchange language, it essentially becomes frozen and cannot respond to new development needs.

</template>
<template #vi>

Dịch thuật trực tiếp đến và từ các domain model hiện có có thể không phải là giải pháp tốt. Những model đó có thể quá phức tạp hoặc cấu trúc kém. Chúng có lẽ không được tài liệu hóa. Nếu một cái được sử dụng như ngôn ngữ trao đổi dữ liệu, về cơ bản nó bị đóng băng và không thể đáp ứng các nhu cầu phát triển mới.

</template>
</Parallel>

<Parallel>
<template #en>

The OPEN HOST SERVICE uses a standardized protocol for multiparty integration. It employs a model of the domain for interchange between systems, even though that model may not be used internally by those systems. Here we go a step further and publish that language, or find one that is already published. By publish I simply mean that the language is readily available to the community that might be interested in using it, and is sufficiently documented to allow independent interpretations to be compatible.

</template>
<template #vi>

OPEN HOST SERVICE sử dụng một giao thức chuẩn hóa cho tích hợp nhiều bên. Nó sử dụng một model của miền bài toán để trao đổi giữa các hệ thống, ngay cả khi model đó có thể không được sử dụng nội bộ bởi các hệ thống đó. Ở đây chúng ta đi thêm một bước và xuất bản ngôn ngữ đó, hoặc tìm một cái đã được xuất bản. Khi tôi nói "xuất bản", tôi đơn giản có nghĩa là ngôn ngữ có sẵn cho cộng đồng có thể quan tâm đến việc sử dụng nó, và được tài liệu hóa đầy đủ để cho phép các cách diễn giải độc lập được tương thích.

</template>
</Parallel>

<Parallel>
<template #en>

Recently, the world of e-commerce has become very excited about a new technology: Extensible Markup Language (XML) promises to make interchange of data much easier. A very valuable feature of XML is that, through the document type definition (DTD) or through XML schemas, XML allows the formal definition of a specialized domain language into which data can be translated. Industry groups have begun to form for the purpose of defining a single standard DTD for their industry so that, say, chemical formula information or genetic coding can be communicated between many parties. Essentially these groups are creating a shared domain model in the form of a language definition.

</template>
<template #vi>

Gần đây, thế giới thương mại điện tử đã trở nên rất hứng khởi về một công nghệ mới: Ngôn ngữ Đánh dấu Mở rộng (XML) hứa hẹn làm cho việc trao đổi dữ liệu dễ dàng hơn nhiều. Một tính năng rất có giá trị của XML là, thông qua định nghĩa loại tài liệu (DTD) hoặc thông qua XML schema, XML cho phép định nghĩa chính thức của một ngôn ngữ miền chuyên biệt mà dữ liệu có thể được dịch sang. Các nhóm ngành đã bắt đầu hình thành với mục đích xác định một DTD chuẩn duy nhất cho ngành của họ để, chẳng hạn, thông tin công thức hóa học hoặc mã hóa di truyền có thể được truyền đạt giữa nhiều bên. Về cơ bản các nhóm này đang tạo ra một domain model chung dưới dạng định nghĩa ngôn ngữ.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Do đó:

</template>
</Parallel>

<Parallel>
<template #en>

**Use a well-documented shared language that can express the necessary domain information as a common medium of communication, translating as necessary into and out of that language.**

</template>
<template #vi>

**Sử dụng một ngôn ngữ chia sẻ được tài liệu hóa tốt có thể biểu đạt thông tin miền cần thiết như một phương tiện giao tiếp chung, dịch thuật khi cần vào và từ ngôn ngữ đó.**

</template>
</Parallel>

<Parallel>
<template #en>

The language doesn't have to be created from scratch. Many years ago, I was contracted by a company that had a software product written in Smalltalk that used DB2 to store its data. The company wanted the flexibility to distribute the software to users without a DB2 license and contracted me to build an interface to Btrieve, a lighter-weight database engine that had a free runtime distribution license. Btrieve is not fully relational, but my client was using only a small part of DB2's power and was within the lowest common denominator of the two databases. The company's developers had built on top of DB2 some abstractions that were in terms of the storage of objects. I decided to use this work as the interface for my Btrieve component.

</template>
<template #vi>

Ngôn ngữ không cần phải được tạo từ đầu. Nhiều năm trước, tôi được thuê bởi một công ty có sản phẩm phần mềm được viết bằng Smalltalk sử dụng DB2 để lưu trữ dữ liệu. Công ty muốn có sự linh hoạt để phân phối phần mềm cho người dùng mà không cần giấy phép DB2 và thuê tôi xây dựng giao diện với Btrieve, một công cụ cơ sở dữ liệu nhẹ hơn có giấy phép phân phối runtime miễn phí. Btrieve không hoàn toàn quan hệ, nhưng khách hàng của tôi chỉ sử dụng một phần nhỏ sức mạnh của DB2 và nằm trong mẫu số chung thấp nhất của hai cơ sở dữ liệu. Các lập trình viên của công ty đã xây dựng trên DB2 một số trừu tượng về lưu trữ các object. Tôi quyết định sử dụng công việc này như giao diện cho component Btrieve của mình.

</template>
</Parallel>

<Parallel>
<template #en>

This approach did work. The software smoothly integrated with my client's system. However, the lack of a formal specification or documentation of the abstractions of persistent objects in the client's design meant a lot of work for me to figure out the requirements of the new component. Also, there wasn't much opportunity to reuse the component to migrate some other application from DB2 to Btrieve. And the new software more deeply entrenched the company's model of persistence, so that refactoring that model of persistent objects would have been even more difficult.

</template>
<template #vi>

Cách tiếp cận này đã hoạt động. Phần mềm được tích hợp mượt mà với hệ thống của khách hàng. Tuy nhiên, việc thiếu một đặc tả chính thức hoặc tài liệu hóa các trừu tượng của các đối tượng bền vững trong thiết kế của khách hàng có nghĩa là rất nhiều công việc cho tôi để tìm ra các yêu cầu của component mới. Ngoài ra, không có nhiều cơ hội để sử dụng lại component để di chuyển một ứng dụng khác từ DB2 sang Btrieve. Và phần mềm mới đã làm sâu hơn mô hình lưu trữ của công ty, vì vậy việc tái cấu trúc model lưu trữ đối tượng đó sẽ càng khó khăn hơn.

</template>
</Parallel>

<Parallel>
<template #en>

A better way might have been to identify the subset of the DB2 interface that the company was using and then support that. The interface of DB2 is made up of SQL and a number of proprietary protocols. Although it is very complex, the interface is tightly specified and thoroughly documented. The complexity would have been mitigated because only a small subset of the interface was being used. If a component had been developed that emulated the necessary subset of the DB2 interface, it could have been very effectively documented for developers simply by identifying the subset. The application it was integrated into already knew how to talk to DB2, so little additional work would have been needed. Future redesign of the persistence layer would have been constrained only to the use of the DB2 subset, just as before the enhancement.

</template>
<template #vi>

Một cách tốt hơn có thể là xác định tập con của giao diện DB2 mà công ty đang sử dụng và sau đó hỗ trợ điều đó. Giao diện của DB2 được tạo thành từ SQL và một số giao thức độc quyền. Mặc dù rất phức tạp, giao diện được chỉ định chặt chẽ và được tài liệu hóa kỹ lưỡng. Sự phức tạp đã được giảm nhẹ vì chỉ có một tập con nhỏ của giao diện đang được sử dụng. Nếu một component đã được phát triển mô phỏng tập con cần thiết của giao diện DB2, nó có thể đã được tài liệu hóa rất hiệu quả cho các lập trình viên chỉ bằng cách xác định tập con. Ứng dụng nó được tích hợp đã biết cách nói chuyện với DB2, vì vậy ít công việc bổ sung sẽ cần thiết. Thiết kế lại tương lai của lớp lưu trữ sẽ bị hạn chế chỉ ở việc sử dụng tập con DB2, giống như trước khi nâng cấp.

</template>
</Parallel>

<Parallel>
<template #en>

The DB2 interface is an example of a PUBLISHED LANGUAGE. In this case, the two models are not in the business domain, but all the principles apply just the same. Because one of the models in the collaboration is already a PUBLISHED LANGUAGE, there is no need to introduce a third language.

</template>
<template #vi>

Giao diện DB2 là một ví dụ về PUBLISHED LANGUAGE. Trong trường hợp này, hai model không thuộc miền kinh doanh, nhưng tất cả các nguyên tắc áp dụng như nhau. Vì một trong các model trong sự hợp tác đã là PUBLISHED LANGUAGE, không cần giới thiệu ngôn ngữ thứ ba.

</template>
</Parallel>

<BiHeading anchor="published-language-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="published-language-s2" en="A PUBLISHED LANGUAGE for Chemistry" vi="PUBLISHED LANGUAGE cho hóa học" />

<Parallel>
<template #en>

Innumerable programs are used to catalog, analyze, and manipulate chemical formulas in industry and academia. Exchanging data has always been difficult, because almost every program uses a different domain model to represent chemical structures. And of course, most of them are written in languages, such as FORTRAN, that do not express the domain model very fully anyway. Whenever anyone wanted to share data, they had to unravel the details of the other system's database and work out some sort of translation scheme.

</template>
<template #vi>

Vô số chương trình được sử dụng để lập danh mục, phân tích và thao tác các công thức hóa học trong công nghiệp và học thuật. Trao đổi dữ liệu luôn khó khăn, vì hầu hết mọi chương trình đều sử dụng một domain model khác nhau để biểu diễn cấu trúc hóa học. Và tất nhiên, hầu hết chúng đều được viết bằng các ngôn ngữ, chẳng hạn như FORTRAN, không biểu đạt đầy đủ domain model. Bất cứ khi nào ai muốn chia sẻ dữ liệu, họ phải tháo gỡ các chi tiết của cơ sở dữ liệu hệ thống kia và xây dựng một số sơ đồ dịch thuật.

</template>
</Parallel>

<Parallel>
<template #en>

Enter the Chemical Markup Language (CML), a dialect of XML intended as a common interchange language for this domain, developed and managed by a group representing academics and industry (Murray-Rust et al. 1995).

</template>
<template #vi>

Bước vào Chemical Markup Language (CML), một phương ngữ của XML nhằm mục đích là ngôn ngữ trao đổi chung cho miền này, được phát triển và quản lý bởi một nhóm đại diện học thuật và công nghiệp (Murray-Rust và cộng sự 1995).

</template>
</Parallel>

<Parallel>
<template #en>

Chemical information is very complex and diverse, and it changes all the time with new discoveries. So they developed a language that could describe the basics, such as the chemical formulas of organic and inorganic molecules, protein sequences, spectra, or physical quantities.

</template>
<template #vi>

Thông tin hóa học rất phức tạp và đa dạng, và nó thay đổi liên tục với các khám phá mới. Vì vậy họ đã phát triển một ngôn ngữ có thể mô tả những điều cơ bản, chẳng hạn như công thức hóa học của các phân tử hữu cơ và vô cơ, trình tự protein, phổ, hoặc các đại lượng vật lý.

</template>
</Parallel>

<Parallel>
<template #en>

Now that the language has been published, tools can be developed that would never have been worth the trouble to write before, when they would have only been usable for one database. For example, a Java application, called the JUMBO Browser, was developed that creates graphical views of chemical structures stored in CML. So if you put your data in the CML format, you'll have access to such visualization tools.

</template>
<template #vi>

Bây giờ ngôn ngữ đã được xuất bản, các công cụ có thể được phát triển sẽ không bao giờ đáng viết trước đây, khi chúng chỉ có thể sử dụng được cho một cơ sở dữ liệu. Ví dụ, một ứng dụng Java, được gọi là JUMBO Browser, đã được phát triển tạo ra các giao diện đồ họa về cấu trúc hóa học được lưu trữ trong CML. Vì vậy nếu bạn đặt dữ liệu của mình ở định dạng CML, bạn sẽ có quyền truy cập vào các công cụ trực quan hóa đó.

</template>
</Parallel>

<Parallel>
<template #en>

In fact, CML gained a double advantage by using XML, a sort of "published meta-language." The learning curve of CML is flattened by people's familiarity with XML; the implementation is eased by various off-the-shelf tools, such as parsers; and documentation is helped by the many books written on all aspects of handling XML.

</template>
<template #vi>

Thực ra, CML đạt được lợi thế kép khi sử dụng XML, một loại "ngôn ngữ meta được xuất bản". Đường cong học tập của CML được làm phẳng bởi sự quen thuộc của mọi người với XML; việc triển khai được dễ dàng hơn bởi nhiều công cụ sẵn có, chẳng hạn như trình phân tích cú pháp; và tài liệu được hỗ trợ bởi nhiều cuốn sách viết về mọi khía cạnh xử lý XML.

</template>
</Parallel>

<Parallel>
<template #en>

Here is a tiny sample of CML. It is only vaguely intelligible to nonspecialists like myself, but the principle is clear.

</template>
<template #vi>

Đây là một mẫu nhỏ của CML. Nó chỉ mơ hồ hiểu được đối với những người không chuyên như tôi, nhưng nguyên tắc rõ ràng.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;CML.ARR ID="array3" EL.TYPE=FLOAT NAME="ATOMIC ORBITAL ELECTRON POPULATIONS" SIZE=30 GLO.ENT=CML.THE.AOEPOPS&gt;

</template>
<template #vi>

&lt;CML.ARR ID="array3" EL.TYPE=FLOAT NAME="ATOMIC ORBITAL ELECTRON POPULATIONS" SIZE=30 GLO.ENT=CML.THE.AOEPOPS&gt;

</template>
</Parallel>

<Parallel>
<template #en>

| 1.17947    | 0.95091    | 0.97175    | 1.00000    | 1.17947    | 0.95090    | 0.97174    | 1.00000    |
|------------|------------|------------|------------|------------|------------|------------|------------|
| 1.17946    | 0.98215    | 0.94049    | 1.00000    | 1.17946    | 0.95091    | 0.97174    | 1.00000    |
| 1.17946    | 0.95091    | 0.97174    | 1.00000    | 1.17946    | 0.98215    | 0.94049    | 1.00000    |
| 0.89789    | 0.89790    | 0.89789    | 0.89789    | 0.89790    | 0.89788    |            |            |
| &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> |

</template>
<template #vi>

| 1.17947 | 0.95091 | 0.97175 | 1.00000 | 1.17947 | 0.95090 | 0.97174 | 1.00000 |
|---|---|---|---|---|---|---|---|
| 1.17946 | 0.98215 | 0.94049 | 1.00000 | 1.17946 | 0.95091 | 0.97174 | 1.00000 |
| 1.17946 | 0.95091 | 0.97174 | 1.00000 | 1.17946 | 0.98215 | 0.94049 | 1.00000 |
| 0.89789 | 0.89790 | 0.89789 | 0.89789 | 0.89790 | 0.89788 | | |
| &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> | &lt;/CML.ARR> |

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

<img class="fig-inline" src="/figs/ch14/misc-074.png" alt="illustration" />

