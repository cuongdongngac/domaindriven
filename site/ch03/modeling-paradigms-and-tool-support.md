---
title: "Modeling Paradigms and Tool Support"
description: "Paradigm mô hình hóa và hỗ trợ công cụ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế hướng mô hình (model-driven design)</span><span class=\"nav-en\">MODEL-DRIVEN DESIGN</span></span>"
  link: "/ch03/model-driven-design"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Để lộ bộ xương: vì sao mô hình quan trọng với người dùng</span><span class=\"nav-en\">Letting the Bones Show: Why Models Matter to Users</span></span>"
  link: "/ch03/letting-the-bones-show-why-models-matter-to-users"
---

<BiHeading anchor="modeling-paradigms-and-tool-support" en="Modeling Paradigms and Tool Support" vi="Paradigm mô hình hóa và hỗ trợ công cụ" />

<Parallel>
<template #en>

To make a MODEL-DRIVEN DESIGN pay off, the correspondence must be literal, exact within bounds of human error. To make such a close correspondence of model and design possible, it is almost essential to work within a modeling paradigm supported by software tools that allow you to create direct analogs to the concepts in the model.

</template>
<template #vi>

Để thiết kế hướng mô hình (model-driven design) phát huy giá trị, sự tương ứng phải mang tính trực tiếp, chính xác trong giới hạn sai số con người. Để tạo ra sự tương ứng chặt chẽ như vậy giữa model và thiết kế, gần như bắt buộc phải làm việc trong một paradigm mô hình hóa được hỗ trợ bởi các công cụ phần mềm cho phép tạo ra các tương đương trực tiếp với các khái niệm trong model.

</template>
</Parallel>

<figure id="fig-3-2" data-figs="3.2">
  <img src="/figs/ch03/fig-3-2.png" alt="Fig. 3.2" />
  <figcaption><strong>Fig. 3.2</strong> An explanatory diagram of buses and nets<br><strong>Hình 3.2</strong> Sơ đồ minh họa các bus và net</figcaption>
</figure>

<Parallel>
<template #en>

Object-oriented programming is powerful because it is based on a modeling paradigm, and it provides implementations of the model constructs. As far as the programmer is concerned, objects really exist in memory, they have associations with other objects, they are organized into classes, and they provide behavior available by messaging. Although many developers benefit from just applying the technical capabilities of objects to organize program code, the real breakthrough of object design comes when the code expresses the concepts of a model. Java and many other tools allow the creation of objects and relationships directly analogous to conceptual object models.

</template>
<template #vi>

Lập trình hướng đối tượng có sức mạnh vì nó dựa trên một paradigm mô hình hóa, và nó cung cấp cài đặt cho các cấu trúc của model. Từ góc nhìn của lập trình viên, các đối tượng thực sự tồn tại trong bộ nhớ, chúng có liên kết với các đối tượng khác, được tổ chức thành các lớp, và cung cấp hành vi thông qua việc gửi thông điệp. Dù nhiều lập trình viên hưởng lợi đơn thuần từ việc áp dụng khả năng kỹ thuật của đối tượng để tổ chức code, bước đột phá thực sự của thiết kế hướng đối tượng đến khi code diễn đạt được các khái niệm của một model. Java và nhiều công cụ khác cho phép tạo ra các đối tượng và mối quan hệ tương đương trực tiếp với các conceptual object model.

</template>
</Parallel>

<Parallel>
<template #en>

Although it has never reached the mass usage that object-oriented languages have, the Prolog language is a natural fit for MODEL-DRIVEN DESIGN. In this case, the paradigm is logic, and the model is a set of logical rules and facts they operate on.

</template>
<template #vi>

Dù chưa bao giờ đạt được mức sử dụng đại trà như các ngôn ngữ hướng đối tượng, ngôn ngữ Prolog rất phù hợp với thiết kế hướng mô hình. Trong trường hợp này, paradigm là logic, và model là một tập hợp các quy tắc logic và các sự kiện mà chúng vận hành trên đó.

</template>
</Parallel>

<Parallel>
<template #en>

MODEL-DRIVEN DESIGN has limited applicability using languages such as C, because there is no modeling paradigm that corresponds to a purely procedural language. Those languages are procedural in the sense that the programmer tells the computer a series of steps to follow. Although the programmer may be thinking about the concepts of the domain, the program itself is a series of technical manipulations of data. The result may be useful, but the program doesn't capture much of the meaning. Procedural languages often support complex data types that begin to correspond to more natural conceptions of the domain, but these complex types are only organized data, and they don't capture the active aspects of the domain. The result is that software written in procedural languages has complicated functions linked together based on anticipated paths of execution, rather than by conceptual connections in the domain model.

</template>
<template #vi>

Thiết kế hướng mô hình có phạm vi áp dụng hạn chế khi dùng các ngôn ngữ như C, vì không có paradigm mô hình hóa nào tương ứng với một ngôn ngữ thuần thủ tục. Những ngôn ngữ đó mang tính thủ tục theo nghĩa lập trình viên nói với máy tính một chuỗi các bước cần thực hiện. Dù lập trình viên có thể đang nghĩ về các khái niệm của domain, bản thân chương trình chỉ là một chuỗi các thao tác kỹ thuật trên dữ liệu. Kết quả có thể hữu ích, nhưng chương trình không nắm bắt được nhiều ý nghĩa. Các ngôn ngữ thủ tục thường hỗ trợ các kiểu dữ liệu phức tạp bắt đầu tương ứng với các khái niệm domain tự nhiên hơn, nhưng những kiểu phức tạp này chỉ là dữ liệu có tổ chức, không nắm bắt được các khía cạnh hoạt động của domain. Kết quả là phần mềm viết bằng ngôn ngữ thủ tục có các hàm phức tạp được liên kết với nhau dựa trên các luồng thực thi được dự đoán trước, thay vì dựa trên các kết nối khái niệm trong domain model.

</template>
</Parallel>

<Parallel>
<template #en>

Before I ever heard of object-oriented programming, I wrote FORTRAN programs to solve mathematical models, which is just the sort of domain in which FORTRAN excels. Mathematical functions are the main conceptual component of such a model and can be cleanly expressed in FORTRAN. Even so, there is no way to capture higher level meaning beyond the functions. Most non-mathematical domains don't lend themselves to MODEL-DRIVEN DESIGN in procedural languages because the domains are not conceptualized as math functions or as steps in a procedure.

</template>
<template #vi>

Trước khi nghe đến lập trình hướng đối tượng, tôi từng viết các chương trình FORTRAN để giải các model toán học — đúng loại domain mà FORTRAN xuất sắc. Các hàm toán học là thành phần khái niệm chính của loại model đó và có thể được diễn đạt gọn gàng bằng FORTRAN. Dù vậy, không có cách nào nắm bắt ý nghĩa ở mức cao hơn ngoài các hàm. Hầu hết các domain phi toán học không phù hợp với thiết kế hướng mô hình trong các ngôn ngữ thủ tục vì các domain đó không được khái niệm hóa dưới dạng hàm toán học hay các bước trong một thủ tục.

</template>
</Parallel>

<Parallel>
<template #en>

Object-oriented design, the paradigm that currently dominates the majority of ambitious projects, is the approach used primarily in this book.

</template>
<template #vi>

Thiết kế hướng đối tượng — paradigm hiện đang thống trị phần lớn các dự án tham vọng — là cách tiếp cận được sử dụng chính trong cuốn sách này.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-and-tool-support-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="modeling-paradigms-and-tool-support-s2" en="From Procedural to MODEL-DRIVEN" vi="Từ thủ tục đến thiết kế hướng mô hình" />

<Parallel>
<template #en>

As discussed in Chapter 1, a printed circuit board (PCB) can be viewed as a collection of electrical conductors (called nets) connecting the pins of various components. There are often tens of thousands of nets. Special software, called a PCB layout tool, finds a physical arrangement for all the nets so that they don't cross or interfere with each other. It does this by optimizing their paths while satisfying an enormous number of constraints placed by the human designers that restrict the way they can be laid out. Although PCB layout tools are very sophisticated, they still have some shortcomings.

</template>
<template #vi>

Như đã thảo luận trong Chương 1, một bảng mạch in (PCB) có thể được xem như một tập hợp các dây dẫn điện (gọi là net) nối các pin của nhiều linh kiện khác nhau. Thường có hàng chục nghìn net như vậy. Phần mềm chuyên dụng, gọi là PCB layout tool, tìm cách sắp xếp vật lý cho toàn bộ các net sao cho chúng không giao nhau hay can nhiễu lẫn nhau. Nó thực hiện điều này bằng cách tối ưu hóa đường đi của chúng trong khi thỏa mãn hàng loạt ràng buộc do các kỹ sư thiết kế đặt ra để giới hạn cách bố trí. Dù các PCB layout tool rất tinh vi, chúng vẫn có một số hạn chế.

</template>
</Parallel>

<Parallel>
<template #en>

One problem is that each of these thousands of nets has its own set of layout rules. PCB engineers see many nets as belonging to natural groupings that should share the same rules. For example, some nets form buses.

</template>
<template #vi>

Một vấn đề là mỗi net trong số hàng nghìn net đó có tập quy tắc bố trí riêng. Các kỹ sư PCB thấy nhiều net thuộc về các nhóm tự nhiên nên chia sẻ cùng quy tắc. Chẳng hạn, một số net tạo thành bus.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch03/misc-007.png" alt="illustration" />

<Parallel>
<template #en>

"bits" of the bus "xyz".

</template>
<template #vi>

Các "bit" của bus "xyz".

</template>
</Parallel>

<Parallel>
<template #en>

By lumping nets into a bus, perhaps 8 or 16 or 256 at a time, the engineer cuts the job down to a more manageable size, improving productivity and reducing errors. The trouble is, the layout tool has no such concept as a bus. Rules have to be assigned to tens of thousands of nets, one net at a time.

</template>
<template #vi>

Bằng cách gom các net thành một bus — 8, 16 hay 256 net một lúc — kỹ sư có thể thu gọn công việc xuống quy mô dễ quản lý hơn, cải thiện năng suất và giảm sai sót. Rắc rối là layout tool không có khái niệm bus. Quy tắc phải được gán cho hàng chục nghìn net, từng net một.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-and-tool-support-s3" en="A Mechanistic Design" vi="Thiết kế cơ học" />

<Parallel>
<template #en>

Desperate engineers worked around this limitation in the layout tool by writing scripts that parse the layout tool's data files and insert rules directly into the file, applying them to an entire bus at a time.

</template>
<template #vi>

Các kỹ sư bất lực đã xử lý xung quanh hạn chế này của layout tool bằng cách viết script phân tích cú pháp các file dữ liệu của tool và chèn quy tắc trực tiếp vào file, áp dụng chúng cho cả một bus cùng một lúc.

</template>
</Parallel>

<Parallel>
<template #en>

The layout tool stores each circuit connection in a net list file, which looks something like this:

</template>
<template #vi>

Layout tool lưu mỗi kết nối mạch điện trong một file net list, trông đại khái như sau:

</template>
</Parallel>

<Parallel>
<template #en>

| Net Name --------   | Component.Pin -------------   |
|---------------------|-------------------------------|
| Xyz0                | A.0, B.0                      |
| Xyz1                | A.1, B.1                      |
| Xyz2                | A.2, B.2                      |

</template>
<template #vi>

| Tên Net --------   | Linh kiện.Pin -------------   |
|--------------------|-------------------------------|
| Xyz0               | A.0, B.0                      |
| Xyz1               | A.1, B.1                      |
| Xyz2               | A.2, B.2                      |

</template>
</Parallel>

<Parallel>
<template #en>

. . .

</template>
<template #vi>

. . .

</template>
</Parallel>

<Parallel>
<template #en>

It stores the layout rules in a file format something like this:

</template>
<template #vi>

Và lưu các quy tắc bố trí trong định dạng file đại khái như sau:

</template>
</Parallel>

<Parallel>
<template #en>

| Net Name --------   | Rule Type ---------   |   Parameters ---------- |
|---------------------|-----------------------|-------------------------|
| Xyz1                | min_linewidth         |                       5 |
| Xyz1                | max_delay             |                      15 |
| Xyz2                | min_linewidth         |                       5 |
| Xyz2 . . .          | max_delay             |                      15 |

</template>
<template #vi>

| Tên Net --------   | Loại quy tắc ---------   |   Tham số ---------- |
|--------------------|--------------------------|----------------------|
| Xyz1               | min_linewidth            |                    5 |
| Xyz1               | max_delay                |                   15 |
| Xyz2               | min_linewidth            |                    5 |
| Xyz2 . . .         | max_delay                |                   15 |

</template>
</Parallel>

<Parallel>
<template #en>

The engineers carefully use a naming convention for the nets so that an alphabetical sort of the data file will place the nets of a bus together in a sorted file. Then their script can parse the file and modify each net based on its bus. Actual code to parse, manipulate, and write the files is just too verbose and opaque to serve this example, so I'll just list the steps in the procedure.

</template>
<template #vi>

Các kỹ sư cẩn thận dùng quy ước đặt tên cho các net sao cho khi sắp xếp file dữ liệu theo bảng chữ cái, các net của cùng một bus sẽ được gom lại. Script sau đó phân tích file và chỉnh sửa từng net dựa trên bus của nó. Code thực tế để phân tích, thao tác và ghi file quá dài dòng và khó đọc để làm ví dụ, nên tôi chỉ liệt kê các bước trong thủ tục.

</template>
</Parallel>

<Parallel>
<template #en>

1. Sort net list file by net name.
2. Read each line in file, seeking first one that starts with bus name pattern.
3. For each line with matching name, parse line to get net name.
4. Append net name with rule text to rules file.
5. Repeat from 3 until left of line no longer matches bus name.

</template>
<template #vi>

1. Sắp xếp file net list theo tên net.
2. Đọc từng dòng trong file, tìm dòng đầu tiên bắt đầu khớp với mẫu tên bus.
3. Với mỗi dòng có tên khớp, phân tích dòng để lấy tên net.
4. Ghép tên net cùng văn bản quy tắc vào file quy tắc.
5. Lặp lại từ bước 3 cho đến khi phần đầu dòng không còn khớp với tên bus.

</template>
</Parallel>

<Parallel>
<template #en>

So the input of a bus rule such as this:

</template>
<template #vi>

Vậy khi nhập một quy tắc bus như thế này:

</template>
</Parallel>

<Parallel>
<template #en>

| Bus Name   | Rule Type   | Parameters   |
|------------|-------------|--------------|
| --------   | ---------   | ----------   |
| Xyz        | max_vias    | 3            |

</template>
<template #vi>

| Tên Bus    | Loại quy tắc | Tham số |
|------------|-------------|---------|
| --------   | ---------   | ------- |
| Xyz        | max_vias    | 3       |

</template>
</Parallel>

<Parallel>
<template #en>

would result in adding net rules to the file like these:

</template>
<template #vi>

sẽ dẫn đến việc thêm các quy tắc net vào file như sau:

</template>
</Parallel>

<Parallel>
<template #en>

| Net Name --------   | Rule Type ---------   |   Parameters ---------- |
|---------------------|-----------------------|-------------------------|
| . . . Xyz0          | max_vias              |                       3 |
| Xyz1                | max_vias              |                       3 |
| Xyz2 . . .          | max_vias              |                       3 |

</template>
<template #vi>

| Tên Net --------   | Loại quy tắc ---------   |   Tham số ---------- |
|--------------------|--------------------------|----------------------|
| . . . Xyz0         | max_vias                 |                    3 |
| Xyz1               | max_vias                 |                    3 |
| Xyz2 . . .         | max_vias                 |                    3 |

</template>
</Parallel>

<Parallel>
<template #en>

I imagine that the person who first wrote such a script had only this simple need, and if this were the only requirement, a script like this would make a lot of sense. But in practice, there are now dozens of scripts. They could, of course, be refactored to share sorting and string matching functions, and if the language supported function calls to encapsulate the details, the scripts could begin to read almost like the summary steps above. But still, they are just file manipulations. A different file format (and there are several) would require starting from scratch, even though the concept of grouping buses and applying rules to them is the same. If you wanted richer functionality or interactivity, you would have to pay for every inch.

</template>
<template #vi>

Tôi hình dung người viết script đó lần đầu chỉ có nhu cầu đơn giản này, và nếu đây là yêu cầu duy nhất, một script như vậy hoàn toàn hợp lý. Nhưng trong thực tế, giờ đã có hàng chục script. Chúng có thể được tái cấu trúc để dùng chung các hàm sắp xếp và khớp chuỗi, và nếu ngôn ngữ hỗ trợ gọi hàm để đóng gói chi tiết, các script có thể bắt đầu đọc gần giống các bước tóm tắt ở trên. Nhưng dù sao, chúng vẫn chỉ là thao tác file. Một định dạng file khác (và có nhiều định dạng) sẽ đòi hỏi làm lại từ đầu, dù khái niệm gom bus và áp quy tắc cho chúng vẫn như cũ. Nếu muốn chức năng phong phú hơn hay tương tác hơn, bạn phải trả giá từng bước.

</template>
</Parallel>

<Parallel>
<template #en>

What the script writers were trying to do was to supplement the tool's domain model with the concept of "bus." Their implementation infers the bus's existence through sorts and string matches, but it does not explicitly deal with the concept.

</template>
<template #vi>

Điều mà những người viết script đang cố làm là bổ sung domain model của tool bằng khái niệm "bus." Cài đặt của họ suy ra sự tồn tại của bus thông qua sắp xếp và khớp chuỗi, nhưng không xử lý khái niệm đó một cách tường minh.

</template>
</Parallel>

<BiHeading anchor="modeling-paradigms-and-tool-support-s4" en="A MODEL-DRIVEN DESIGN" vi="Thiết kế hướng mô hình" />

<Parallel>
<template #en>

The preceding discussion has already described the concepts the domain experts use to think about their problems. Now we need to organize those concepts explicitly into a model we can base software on.

</template>
<template #vi>

Phần thảo luận trước đã mô tả các khái niệm mà các chuyên gia domain dùng để suy nghĩ về bài toán của họ. Bây giờ chúng ta cần tổ chức những khái niệm đó một cách tường minh thành một model mà phần mềm có thể dựa vào.

</template>
</Parallel>

<figure id="fig-3-3" data-figs="3.3">
  <img src="/figs/ch03/fig-3-3.png" alt="Fig. 3.3" />
  <figcaption><strong>Fig. 3.3</strong> A class diagram oriented toward efficient assignment of layout rules<br><strong>Hình 3.3</strong> Sơ đồ lớp hướng đến việc gán quy tắc bố trí hiệu quả</figcaption>
</figure>

<Parallel>
<template #en>

With these objects implemented in an object-oriented language, the core functionality becomes almost trivial.

</template>
<template #vi>

Khi các đối tượng này được cài đặt trong một ngôn ngữ hướng đối tượng, chức năng cốt lõi trở nên gần như tầm thường.

</template>
</Parallel>

<Parallel>
<template #en>

The assignRule() method can be implemented on Abstract Net. The assignedRules() method on Net takes its own rules and its Bus's rules.

</template>
<template #vi>

Phương thức `assignRule()` có thể cài đặt trên `AbstractNet`. Phương thức `assignedRules()` trên `Net` lấy cả quy tắc của chính nó lẫn quy tắc của `Bus` chứa nó.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
abstract class AbstractNet {
    private Set rules;
    void assignRule(LayoutRule rule) {
        rules.add(rule);
    }
Set assignedRules() {
    return rules;
}
}

class Net extends AbstractNet {
    private Bus bus;
    Set assignedRules() {
        Set result = new HashSet();
        result.addAll(super.assignedRules());
        result.addAll(bus.assignedRules());
        return result;
    }
}
```

<Parallel>
<template #en>

Of course, there would be a great deal of supporting code, but this covers the basic functionality of the script.

</template>
<template #vi>

Tất nhiên sẽ có rất nhiều code hỗ trợ, nhưng đoạn này đã bao quát chức năng cơ bản của script.

</template>
</Parallel>

<Parallel>
<template #en>

The application requires import/export logic, which we'll encapsulate into some simple services.

</template>
<template #vi>

Ứng dụng cần logic nhập/xuất, và chúng ta sẽ đóng gói chúng vào một số service đơn giản.

</template>
</Parallel>

<Parallel>
<template #en>

| Service         | Responsibility                                                            |
|-----------------|---------------------------------------------------------------------------|
| Net List import | Reads Net List file, creates instance of Net for each entry               |
| Net Rule export | Given a collection of Nets, writes all attached rules into the Rules File |

</template>
<template #vi>

| Service            | Trách nhiệm                                                                        |
|--------------------|------------------------------------------------------------------------------------|
| Net List import    | Đọc file Net List, tạo một instance của Net cho mỗi mục                            |
| Net Rule export    | Nhận vào một tập hợp Net, ghi tất cả quy tắc đính kèm vào file Rules               |

</template>
</Parallel>

<Parallel>
<template #en>

We'll also need a few utilities:

</template>
<template #vi>

Chúng ta cũng cần một số tiện ích:

</template>
</Parallel>

<Parallel>
<template #en>

| Class                | Responsibility                                                                        |
|----------------------|---------------------------------------------------------------------------------------|
| Net Repository       | Provides access to Nets by name                                                       |
| Inferred Bus Factory | Given a collection of Nets, uses naming conventions to infer Buses, creates instances |
| Bus Repository       | Provides access to Buses by name                                                      |

</template>
<template #vi>

| Lớp                    | Trách nhiệm                                                                                      |
|------------------------|--------------------------------------------------------------------------------------------------|
| Net Repository         | Cung cấp truy cập vào các Net theo tên                                                            |
| Inferred Bus Factory   | Nhận vào một tập hợp Net, dùng quy ước đặt tên để suy ra các Bus, tạo các instance tương ứng     |
| Bus Repository         | Cung cấp truy cập vào các Bus theo tên                                                            |

</template>
</Parallel>

<Parallel>
<template #en>

Now, starting the application is a matter of initializing the repositories with imported data:

</template>
<template #vi>

Lúc này, khởi động ứng dụng chỉ là việc khởi tạo các repository với dữ liệu đã nhập:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Collection nets = NetListImportService.read(aFile);
NetRepository.addAll(nets);
Collection buses = InferredBusFactory.groupIntoBuses(nets);
BusRepository.addAll(buses);
```

<Parallel>
<template #en>

Each of the services and repositories can be unit-tested. Even more important, the core domain logic can be tested. Here is a unit test of the most central behavior (using the JUnit test framework):

</template>
<template #vi>

Mỗi service và repository đều có thể được kiểm thử đơn vị (unit test). Quan trọng hơn, logic domain cốt lõi cũng có thể được kiểm thử. Dưới đây là một unit test cho hành vi trung tâm nhất (sử dụng framework JUnit):

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void testBusRuleAssignment() {
    Net a0 = new Net("a0");
    Net a1 = new Net("a1");
    Bus a = new Bus("a");
    //Bus is not conceptually dependent
    a.addNet(a0);
    //on name-based recognition, and so
    a.addNet(a1);
    //its tests should not be either. NetRule minWidth4 =
    NetRule.create(MIN_WIDTH, 4);
    a.assignRule(minWidth4);
    assertTrue(a0.assignedRules().contains(minWidth4));
    assertEquals(minWidth4, a0.getRule(MIN_WIDTH));
    assertEquals(minWidth4, a1.getRule(MIN_WIDTH));
}
```

<Parallel>
<template #en>

An interactive user interface could present a list of buses, allowing the user to assign rules to each, or it could read from a file of rules for backward compatibility. A façade makes access simple for either interface. Its implementation echoes the test:

</template>
<template #vi>

Một giao diện người dùng tương tác có thể hiển thị danh sách các bus, cho phép người dùng gán quy tắc cho từng bus, hoặc đọc từ file quy tắc để tương thích ngược. Một façade giúp truy cập đơn giản cho cả hai giao diện. Cài đặt của nó phản chiếu bài test:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void assignBusRule(String busName, String ruleType, double parameter){
    Bus bus = BusRepository.getByName(busName);
    bus.assignRule(NetRule.create(ruleType, parameter));
}
Finishing: NetRuleExport.write(aFileName, NetRepository.allNets());
```

<Parallel>
<template #en>

(The service asks each Net for assignedRules(), and then writes them fully expanded.)

</template>
<template #vi>

(Service hỏi từng Net về `assignedRules()`, rồi ghi chúng ra đầy đủ.)

</template>
</Parallel>

<Parallel>
<template #en>

Of course, if there were only one operation (as in the example), the script-based approach might be just as practical. But in reality, there were 20 or more. The MODEL-DRIVEN DESIGN scales easily and can include constraints on combining rules and other enhancements.

</template>
<template #vi>

Tất nhiên, nếu chỉ có một phép tính (như trong ví dụ), cách tiếp cận dùng script có thể cũng thực tế không kém. Nhưng trong thực tế có đến 20 phép tính trở lên. Thiết kế hướng mô hình dễ dàng mở rộng và có thể bao gồm ràng buộc khi kết hợp quy tắc cũng như các cải tiến khác.

</template>
</Parallel>

<Parallel>
<template #en>

The second design also accommodates testing. Its components have well-defined interfaces that can be unit-tested. The only way to test the script is to do an end-to-end file-in/file-out comparison.

</template>
<template #vi>

Thiết kế thứ hai cũng thuận tiện cho kiểm thử. Các thành phần của nó có giao diện được định nghĩa rõ ràng, có thể kiểm thử đơn vị. Cách duy nhất để kiểm thử script là so sánh file đầu vào/đầu ra toàn trình.

</template>
</Parallel>

<Parallel>
<template #en>

Keep in mind that such a design does not emerge in a single step. It would take several iterations of refactoring and knowledge crunching to distill the important concepts of the domain into a simple, incisive model.

</template>
<template #vi>

Hãy nhớ rằng một thiết kế như vậy không xuất hiện trong một bước duy nhất. Cần nhiều vòng tái cấu trúc (refactoring) và chắt lọc tri thức (knowledge crunching) để chắt lọc các khái niệm quan trọng của domain thành một model đơn giản, sắc bén.

</template>
</Parallel>
