n=Number(prompt("Enter the pattern line"));
let str="";

        str = "";
        function squareHollowPattern(n){
            console.log("%c 1.Square Hollow Pattern", "color: red; font-size: 16px;");
            for (let i=1; i<=n; i++){
                for(let j=1; j<=n; j++){
                 
                    if(i === 1 || j === 1 || i === n || j === n){
                    str +="* ";
                    }
                    else{
                        str +="  ";
                    }
                }
                    str +="\n";
            }   
            return(str);
        }
function numberTrianglePattern(n){
  console.log("%c 2.Number Triangle","color: red; font-size: 16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            str+=i+" ";
        }
        str+='\n'
    }
    return str;
}
function numberIncreasingPyramidPattern(n){
   console.log("%c 3.Number Increasing Pyramid","color:red; font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(j=1;j<=i;j++){
            str+=j+' ';
        }
        str+="\n"
    }
    return str;
}
function numberIncreasingReversePyramidPattern(n){
    console.log("%c 4.Number Increasing Reverse Pyramid ","color:red; font-size:16px;");
    str="";
    for(i=n;i>0;i--){
        for(j=1;j<=i;j++){
            str+=j+' ';
        }
        str+="\n";
    }
    return str;
}
function numberChangingPyramidPattern(n){
     console.log("%c 5.Number changing Pyramid", "color: red;font-size:16px;");
    str="";
    let num=0;
    for(i=1;i<=n;i++){
        for(j=1;j<=i;j++){
            num++;
            str+=num+' ';
        }
        str+="\n";
    }
    return str;
}
function zeroOneTrianglePattern(n){
    console.log("%c 6.zero One Triangle Pyramid", "color: red; font-size: 16px;");
    str=""
    for(i=1;i<=n;i++){
        for(j=1;j<=i;j++){
            if((i+j)%2==0){
                str+=1+" ";
            }
            else{
                str+=0+" "
            }
        }
        str+='\n'
    }
    return str
}
function palindromeTrianglePattern(n){
    console.log("%c 7. Palindrome Triangular","color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+='  ';
        }
        for(j=i;j>0;j--){
            str+=j+' ';
        }
        for(k=2;k<=i;k++){
            str+=k+' ';
        }
        str+="\n";
    }
    return str;
}
function rhombusPattern(n){
     console.log("%c 8.Rhombus Pattern","color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<i;s++){
            str+=" ";
        }
        for(j=1;j<=n-1;j++){
            str+="* "
        }
        str+="\n"
    }
    return str;
}
function diamondPattern(n){
    console.log("%c 9.Diamond Pattern","color:red;font-size:16px;")
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            str+="* "
        }
        str+="\n";
    }
    for(i=(n-1);i>0;i--){
        for(s=1;s<=(n-i);s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            str+="* ";
        }
        str+="\n";
    }
    return str;
}
 
        
        function butterfly(n){
            console.log("%c 10.Butterfly Star Pattern","color:red;font-size:16px;");
            str = "";
            for (let i=1; i<=n; i++){
                for (let k=1; k<= i; k++){
                    str +="* ";
                }
                for(let j =1; j<=2*(n-i); j++){
                    str+="  "
                }
                for (let s = 1; s<=i; s++){
                    str+="* "
                }
                    str +="\n";
            }   
            for (let i=n-1; i>=1; i--){
                for (let k=1; k<= i; k++){
                    str +="* ";
                    
                }
                for(let j =1; j<=2 *(n-i); j++){
                    str+="  ";
                }
                for (let s = 1; s<=i; s++){
                    str+="* "
                }
                    str +="\n";
            } 
            return str;
        }


function squareFillPattern(n){
    console.log("%c 11.sqaure Filled " , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(j=1;j<=n;j++){
            str+="* "
        }
        str+="\n";
    }
    return str;
}
function rightHalfPyramidPattern(n){
       console.log("%c 12.Right Half Pyramid" , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(j=1;j<=i;j++){
            str+="* ";
        }
        str+="\n";
    }
    return str;
}
function reverseRightPyramidPattern(n){
   console.log("%c 13.Reverse Right Half Pyramid" , "color:red;font-size:16px;");
    str="";
    for(i=n;i>=1;i--){
        for(j=1;j<=i;j++){
            str+="* ";
        }
        str+="\n";
    }
    return str;
}
function leftHalfPyramidPattern(n){
    console.log("%c 14.Left Half Pyramid" , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+="  "
        }
        for(j=1;j<=i;j++){
           str+="* " 
        }
        str+="\n";
    }
    return str;
}
function reverseleftHalfPyramidPattern(n){
     console.log("%c 15.Reverse Left Half Pyramid ","color:red;font-size:16px;");
    str="";
    for(i=n;i>0;i--){
        for(s=1;s<=(n-i);s++){
            str+="  ";
        }
        for(j=1;j<=i;j++){
            str+="* ";
        }
        str+="\n";
    }
    return str;
}
function kPattern(n){
     console.log("%c 16.K Pattern","color:red;font-size:16px;");
    str="";
    for(i=n;i>0;i--){
        for(j=1;j<=i;j++){
            str+="* ";
        }

        str+="\n";
    }
    for(i=2;i<=n;i++){
        for(j=1;j<=i;j++){
            str+="* ";
        }
        str+="\n";
    }
    return str
}
function triangleStarPattern(n){
     console.log("%c 17.Tringle Star Pattern" , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            str+="* "
        }
    
        str+="\n";
    }
    return str;
}
function reverseNumberTrianglePattern(n){
console.log("%c 18.Reverse Number Triangle" , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<i;s++){
            str+=" ";
        }
        for(j=i;j<=n;j++){
            str+=j+" ";
        }
        str+="\n";
    }
    return str;
}
function mirrorImageTrianglePattern(n){
   console.log("%c 19. Mirror Image Triangle Pattern", "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<i;s++){
            str+=" ";
        }
        for(j=i;j<=n;j++){
            str+=j+' ';
        }
        str+="\n";
    }
    for(i=(n-1);i>=1;i--){
        for(s=1;s<i;s++){
            str+=" ";
        }
        for(j=i;j<=n;j++){
            str+=j+" ";
        }
        str+="\n";
    }
    return str;
}
function hollowTrianglePattern(n){
    console.log("%c 20. Hollow Triangle Pattern" , "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=n-i;s++){
            str+=" "
        }
        for(j=1;j<=i;j++){
            if(i==1||j==1||j==i||i==n){
                str+=" *"
            }
            else{
                str+="  ";
            }
        }
        str+='\n'
    }
    return str
}
function hollowReverseTrianglePattern(n){
     console.log("%c 21. Hollow Reverse Triangle Pattern" , "color:red;font-size:16px;");
    str="";
    for(i=n;i>0;i--){
        for(s=1;s<=(n-i);s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            if(i==n||j==1||i==j){
                str+=" *";
            }
            else{
                str+="  ";
            }
        }
        str+='\n';

    }
    return str;
}
function hollowDiamondPyramid(n){
     console.log("%c 22. Hollow Diamond Pyramid" , "color:red;font-size:16px;");
    str=""
    for(i=1;i<=n;i++){
        for(s=1;s<=n-i;s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            if(i==1||i==j||j==1){
                str+=' *'
            }
            else{
                str+='  ';
            }
            
        }
        str+='\n';
    }
    for(i=n-1;i>0;i--){
        for(s=1;s<=n-i;s++){
            str+=" ";
        }
        for(j=1;j<=i;j++){
            if(i==1||i==j||j==1){
                str+=' *'
            }
            else{
                str+='  ';
            }
        }
        str+="\n";
    }
    return str;
}
function hollowHourglassPattern(n){
    console.log("%c 23.Hollow Hourglass Pattern", "color:red;font-size:16px;");
    str="";
    for(i=n;i>0;i--){
        for(s=1;s<=(n-i);s++){
            str+=' ';
        }
        for(j=1;j<=i;j++){
            if(i==n||j==1||i==j){
                str+=" *"
            }
            else{
                str+="  "
            }
        }
        str+='\n'
    }
    for(i=2;i<=n;i++){
        for(s=1;s<=(n-i);s++){
            str+=' ';
        }
        for(j=1;j<=i;j++){
            if(i==n||j==1||i==j){
                str+=" *"
            }
            else{
                str+="  "
            }
        }
        str+='\n'
    }
    return str;
}


function pascalsTriangle(n){
   console.log("%c 24.Pascal Triangle", "color:red;font-size:16px;");
    str="";
    for(i=1;i<=n;i++){
        for(s=1;s<=n-i;s++){
            str+=' ';
        }
        num=1;
        for(j=1;j<=i;j++){
            str+=num+' ';
            num=num*(i-j)/j;
        }
        str+='\n';
    }
    return str;
}


function rightPascalTrianglePattern(n) {
    console.log("%c 25.Right Pascal Triangle","color: red; font-size:16px;");
    let str = "";

    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    
    for (let i = n - 1; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            str += "* ";
        }
        str += "\n";
    }
    return str;
}
function init(n){
    console.log(squareHollowPattern(n)); 
    console.log(numberTrianglePattern(n));    
    console.log(numberIncreasingPyramidPattern(n));     
    console.log(numberIncreasingReversePyramidPattern(n));     
    console.log(numberChangingPyramidPattern(n));               
    console.log(zeroOneTrianglePattern(n));
    console.log(palindromeTrianglePattern(n));
    console.log(rhombusPattern(n));
    console.log(diamondPattern(n));
    console.log(butterfly(n));
    console.log(squareFillPattern(n));
    console.log(rightHalfPyramidPattern(n));
    console.log(reverseRightPyramidPattern(n));
    console.log(leftHalfPyramidPattern(n));
    console.log(reverseleftHalfPyramidPattern(n));
    console.log(kPattern(n));
    console.log(triangleStarPattern(n));
    console.log(reverseNumberTrianglePattern(n));
    console.log(mirrorImageTrianglePattern(n));
    console.log(hollowTrianglePattern(n));
    console.log(hollowReverseTrianglePattern(n));
    console.log(hollowDiamondPyramid(n));
    console.log(hollowHourglassPattern(n));
    console.log(pascalsTriangle(n));
    console.log(rightPascalTrianglePattern(n));
}
init(n);